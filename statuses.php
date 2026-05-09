<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lead Statuses</title>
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
    <h1>Lead Statuses</h1>

    <div class="filters">
        <input type="date" id="dateFrom">
        <input type="date" id="dateTo">
        <button id="loadStatuses">Load Statuses</button>
    </div>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Status</th>
                <th>FTD</th>
            </tr>
        </thead>
        <tbody id="statusesTable"></tbody>
    </table>
</div>

<script src="js/api.js"></script>
<script src="js/statuses.js"></script>

</body>
</html>