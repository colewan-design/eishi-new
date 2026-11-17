<?php
/**
 * Contact form endpoint. The site itself is static (nuxt generate), and
 * Hostinger runs PHP next to it, so the form posts here and this sends the
 * message by email.
 *
 * Responds with JSON: {"ok": true} or {"ok": false, "error": "<code>"}.
 */
declare(strict_types=1);

const TO_EMAIL = 'eishiproperties@gmail.com';
// Must be an address on eishipartners.com so the mail passes SPF checks.
const FROM_EMAIL = 'noreply@eishipartners.com';
const FROM_NAME = 'EISHI Partners Website';
const MAX_SENDS_PER_HOUR = 5;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Trims a single-line field and strips line breaks and control characters. */
function clean_line($value, int $maxLength): string
{
    $value = is_string($value) ? $value : '';
    $value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return mb_substr(trim($value), 0, $maxLength);
}

/** Trims a multi-line field, keeping line breaks but dropping other control characters. */
function clean_text($value, int $maxLength): string
{
    $value = is_string($value) ? $value : '';
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', '', $value) ?? '';
    return mb_substr(trim($value), 0, $maxLength);
}

/** Allows MAX_SENDS_PER_HOUR messages per IP address per hour. */
function within_rate_limit(string $ip): bool
{
    $file = sys_get_temp_dir() . '/eishi-contact-' . hash('sha256', $ip) . '.json';
    $now = time();
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true; // Never block real messages because of a storage problem.
    }
    flock($handle, LOCK_EX);
    $times = json_decode(stream_get_contents($handle) ?: '[]', true);
    $times = array_values(array_filter(is_array($times) ? $times : [], fn($t) => is_int($t) && $t > $now - 3600));
    $allowed = count($times) < MAX_SENDS_PER_HOUR;
    if ($allowed) {
        $times[] = $now;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($times));
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

// Only accept posts from this site's own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && strcasecmp((string) parse_url($origin, PHP_URL_HOST), (string) parse_url('http://' . $host, PHP_URL_HOST)) !== 0) {
    respond(403, ['ok' => false, 'error' => 'forbidden']);
}

$raw = file_get_contents('php://input', false, null, 0, 64 * 1024);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Hidden field that people never see or fill in; bots usually do.
// Pretend it worked so the bot has no reason to retry.
if (!empty($data['website'])) {
    respond(200, ['ok' => true]);
}

$name = clean_line($data['name'] ?? '', 100);
$email = clean_line($data['email'] ?? '', 254);
$phone = clean_line($data['phone'] ?? '', 40);
$subject = clean_line($data['subject'] ?? '', 150);
$message = clean_text($data['message'] ?? '', 5000);
$language = clean_line($data['language'] ?? '', 20);
$page = clean_line($data['page'] ?? '', 300);

if ($name === '' || $message === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, ['ok' => false, 'error' => 'invalid']);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
if (!within_rate_limit($ip)) {
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}

$subjectLine = '[Website] ' . ($subject !== '' ? $subject : 'New inquiry') . ' - ' . $name;
$body = implode("\n", [
    'Name:     ' . $name,
    'Email:    ' . $email,
    'Phone:    ' . ($phone !== '' ? $phone : '-'),
    'Subject:  ' . ($subject !== '' ? $subject : '-'),
    'Language: ' . ($language !== '' ? $language : '-'),
    'Page:     ' . ($page !== '' ? $page : '-'),
    '',
    $message,
    '',
    '--',
    'Sent from the contact form on eishipartners.com. Reply to this email to answer ' . $name . ' directly.',
]);

$headers = implode("\r\n", [
    'From: =?UTF-8?B?' . base64_encode(FROM_NAME) . '?= <' . FROM_EMAIL . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$sent = mail(
    TO_EMAIL,
    '=?UTF-8?B?' . base64_encode($subjectLine) . '?=',
    $body,
    $headers,
    '-f' . FROM_EMAIL
);

if (!$sent) {
    error_log('Contact form: mail() failed for message from ' . $email);
    respond(502, ['ok' => false, 'error' => 'send_failed']);
}

respond(200, ['ok' => true]);
