<?php

header('Content-Type: application/json');

$token = 'ba67df6a-a17c-476f-8e95-bcdb75ed3958';
$baseUrl = 'https://crm.belmar.pro/api/v1/';

$endpoint = $_GET['endpoint'] ?? '';

if (!$endpoint) {
    echo json_encode([
        'status' => false,
        'error' => 'Endpoint is required'
    ]);
    exit;
}

$input = file_get_contents('php://input');

$ch = curl_init($baseUrl . $endpoint);

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $input,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'token: ' . $token
    ]
]);

$response = curl_exec($ch);

if (curl_errno($ch)) {
    echo json_encode([
        'status' => false,
        'error' => curl_error($ch)
    ]);
    curl_close($ch);
    exit;
}

curl_close($ch);

echo $response;