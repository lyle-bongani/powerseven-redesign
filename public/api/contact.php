<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Parse JSON body or standard form-encoded POST
$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot check (silent success for bots)
if (!empty($data['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Thank you. Your inquiry has been received.']);
    exit;
}

$cleanLine = static function (?string $v): string {
    return trim(str_replace(["\r", "\n"], ' ', (string) ($v ?? '')));
};

$name     = $cleanLine($data['name'] ?? '');
$email    = $cleanLine($data['email'] ?? '');
$phone    = $cleanLine($data['phone'] ?? '');
$subject  = $cleanLine($data['subject'] ?? 'Request a Quote');
$message  = trim((string) ($data['message'] ?? ''));
$product  = $cleanLine($data['product'] ?? '');
$colour   = $cleanLine($data['colour'] ?? '');
$size     = $cleanLine($data['size'] ?? '');
$quantity = $cleanLine($data['quantity'] ?? '');
$branch   = $cleanLine($data['branch'] ?? 'Both');

if ($name === '' || mb_strlen($name) < 2) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'field' => 'name', 'message' => 'Please enter your name.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'field' => 'email', 'message' => 'Enter a full email address, like name@company.co.zw']);
    exit;
}

if ($message === '' && $product === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'field' => 'message', 'message' => 'Please tell us what you need so we can quote accurately.']);
    exit;
}

// Determine recipient(s)
$recipients = 'saleshre@powerseven.co.zw, salesbyo@powerseven.co.zw';
if (strtolower($branch) === 'harare') {
    $recipients = 'saleshre@powerseven.co.zw';
} elseif (strtolower($branch) === 'bulawayo') {
    $recipients = 'salesbyo@powerseven.co.zw';
}

$mailSubject = '[Power Seven Website] ' . $subject . ($product !== '' ? ' - ' . $product : '');

$lines = [
    'New website inquiry from Power Seven Canvas & Industrial',
    '--------------------------------------------------------',
    'Name:     ' . $name,
    'Email:    ' . $email,
    'Phone:    ' . ($phone !== '' ? $phone : 'Not provided'),
    'Subject:  ' . $subject,
];

if ($product !== '') {
    $lines[] = 'Product:  ' . $product;
}
if ($colour !== '') {
    $lines[] = 'Colour:   ' . $colour;
}
if ($size !== '') {
    $lines[] = 'Size:     ' . $size;
}
if ($quantity !== '') {
    $lines[] = 'Quantity: ' . $quantity;
}
if ($branch !== '') {
    $lines[] = 'Branch:   ' . $branch;
}

$lines[] = '';
$lines[] = 'Message:';
$lines[] = $message !== '' ? $message : '(Quote requested for product above)';
$lines[] = '';
$lines[] = 'Sent at:  ' . gmdate('Y-m-d H:i:s') . ' UTC';

$body = implode("\r\n", $lines);

$host = preg_replace('/[^a-zA-Z0-9.-]/', '', $_SERVER['HTTP_HOST'] ?? 'powerseven.co.zw');
$fromAddress = 'noreply@' . ($host !== '' ? $host : 'powerseven.co.zw');

$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Power Seven Website <' . $fromAddress . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
]);

// Persist a local backup log so inquiries are never lost even before SMTP/DNS cutover
$record = [
    'timestamp' => gmdate('c'),
    'name'      => $name,
    'email'     => $email,
    'phone'     => $phone,
    'subject'   => $subject,
    'product'   => $product,
    'colour'    => $colour,
    'size'      => $size,
    'quantity'  => $quantity,
    'branch'    => $branch,
    'message'   => $message,
];
@file_put_contents(
    __DIR__ . '/inquiries.jsonl',
    json_encode($record, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

$sent = @mail($recipients, $mailSubject, $body, $headers);

echo json_encode([
    'ok'       => true,
    'emailed'  => $sent,
    'message'  => 'Thank you, ' . $name . '. Your request has been received—our sales team in Harare and Bulawayo will respond shortly.',
]);
