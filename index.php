<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Add Lead</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>

<header>
    <nav>
        <a href="index.php">Add Lead</a>
        <a href="statuses.php">Statuses</a>
    </nav>
</header>

<div class="container">
    <h1>Add Lead</h1>

    <form id="leadForm">
        <input type="text" name="firstName" placeholder="First Name" required>
        <input type="text" name="lastName" placeholder="Last Name" required>
        <input type="tel" name="phone" placeholder="Phone" required>
        <input type="email" name="email" placeholder="Email" required>

        <button type="submit">Submit</button>
    </form>

    <div id="message"></div>
</div>

<script src="js/api.js"></script>
<script src="js/form.js"></script>

</body>
</html>