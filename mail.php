<?php

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contact");
    exit;
}

require_once __DIR__ . "/db.php";

// FORM DATA
$name = trim($_POST["name"] ?? "");
$travel_date = trim($_POST["travel_date"] ?? "");
$email = trim($_POST["email"] ?? "");
$travellers = trim($_POST["travellers"] ?? "");
$phoneno = trim($_POST["phoneno"] ?? "");
$destination = trim($_POST["destination"] ?? "");
$message = trim($_POST["message"] ?? "");

// VALIDATION
if (
    empty($name) ||
    empty($travel_date) ||
    empty($email) ||
    empty($phoneno) ||
    empty($destination)
) {
    echo "<script>
        alert('Please fill all required fields.');
        window.history.back();
    </script>";
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo "<script>
        alert('Please enter a valid email address.');
        window.history.back();
    </script>";
    exit;
}

// ===============================
// SAVE ENQUIRY TO DATABASE
// ===============================

try {

    $sql = "INSERT INTO enquiries
    (name, travel_date, email, travellers, phoneno, destination, message)
    VALUES
    (:name, :travel_date, :email, :travellers, :phoneno, :destination, :message)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":name" => $name,
        ":travel_date" => $travel_date,
        ":email" => $email,
        ":travellers" => $travellers,
        ":phoneno" => $phoneno,
        ":destination" => $destination,
        ":message" => $message
    ]);

} catch (PDOException $e) {

    error_log($e->getMessage());

    echo "<script>
        alert('Database error. Please try again.');
        window.history.back();
    </script>";

    exit;
}

// ===============================
// EMAIL
// ===============================

$to = "ops2madvdmc@gmail.com";

$subject = "New Travel Enquiry - MADV Travels";

$body = "
<html>
<head>
<meta charset='UTF-8'>
</head>

<body style='font-family:Arial,sans-serif;'>

<h2 style='color:#0b1f4d;'>New Travel Enquiry - MADV Travels</h2>

<table cellpadding='10' cellspacing='0' border='1'
style='border-collapse:collapse;width:100%;max-width:700px;'>

<tr>
<td><strong>Full Name</strong></td>
<td>" . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . "</td>
</tr>

<tr>
<td><strong>Travel Date</strong></td>
<td>" . htmlspecialchars($travel_date, ENT_QUOTES, 'UTF-8') . "</td>
</tr>

<tr>
<td><strong>Email</strong></td>
<td>" . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . "</td>
</tr>

<tr>
<td><strong>Phone Number</strong></td>
<td>" . htmlspecialchars($phoneno, ENT_QUOTES, 'UTF-8') . "</td>
</tr>

<tr>
<td><strong>No. of Travellers</strong></td>
<td>" . htmlspecialchars($travellers, ENT_QUOTES, 'UTF-8') . "</td>
</tr>

<tr>
<td><strong>Destination</strong></td>
<td>" . htmlspecialchars($destination, ENT_QUOTES, 'UTF-8') . "</td>
</tr>

<tr>
<td><strong>Message</strong></td>
<td>" . nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8')) . "</td>
</tr>

</table>

<br>

<p>
<strong>MADV DMC CO., LTD.</strong><br>
Website: www.myasiandreamvacation.com
</p>

</body>
</html>
";

// ===============================
// EMAIL HEADERS
// ===============================

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: MADV Travels <ops2madvdmc@gmail.com>\r\n";
$headers .= "Reply-To: " . $email . "\r\n";

// ===============================
// SEND EMAIL
// ===============================

$mailSent = mail($to, $subject, $body, $headers);

// ===============================
// THANK YOU PAGE
// ===============================

header("Location: thankyou");
exit;

?>