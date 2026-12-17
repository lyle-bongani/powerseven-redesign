<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

if (!empty($data['website'])) {
    echo json_encode(['ok' => true, 'message' => 'Subscribed!']);
    exit;
}

$email = trim(str_replace(["\r", "\n"], '', (string) ($data['email'] ?? '')));
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Enter a full email address, like name@company.co.zw']);
    exit;
}

$record = [
    'timestamp' => gmdate('c'),
    'email'     => $email,
];
@file_put_contents(
    __DIR__ . '/newsletter.jsonl',
    json_encode($record, JSON_UNESCAPED_SLASHES) . PHP_EOL,
    FILE_APPEND | LOCK_EX
);

$host = preg_replace('/[^a-zA-Z0-9.-]/', '', $_SERVER['HTTP_HOST'] ?? 'powerseven.co.zw');
$fromAddress = 'noreply@' . ($host !== '' ? $host : 'powerseven.co.zw');
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Power Seven Website <' . $fromAddress . '>',
]);
@mail(
    'saleshre@powerseven.co.zw',
    '[Power Seven Website] New mailing list subscriber',
    "New subscriber email: {$email}\r\nSubscribed at: " . gmdate('Y-m-d H:i:s') . " UTC\r\n",
    $headers
);

echo json_encode([
    'ok'      => true,
    'message' => 'You are on the list for new products and stock updates.',
]);
