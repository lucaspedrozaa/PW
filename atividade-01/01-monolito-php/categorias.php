<?php
// PROJETO 1 — Listagem de categorias (também "tudo junto").
$pdo = new PDO('sqlite:' . __DIR__ . '/data/loja.sqlite');
$categorias = $pdo->query("SELECT id, nome, emoji, descricao FROM categorias ORDER BY id")
                  ->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Categorias — Monólito PHP</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #1c1917; background: #f5f5f4; padding: 32px 20px; }
        .wrap { max-width: 960px; margin: 0 auto; }
        .menu a { display: inline-block; margin-right: 8px; padding: 6px 14px; border-radius: 8px; background: #fff; border: 1px solid #e7e5e4; color: #b45309; text-decoration: none; font-weight: bold; }
        .badge { display: inline-block; margin-top: 16px; padding: 6px 12px; border-radius: 999px; background: #fef3c7; color: #b45309; font-weight: bold; font-size: 13px; }
        h1 { margin: 12px 0 4px; font-size: 28px; }
        .sub { color: #78716c; margin: 0 0 28px; }
        .grid { display: grid; gap: 18px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
        .card { display: block; text-decoration: none; color: inherit; background: #fff; border: 1px solid #e7e5e4; border-radius: 14px; padding: 22px; }
        .card:hover { box-shadow: 0 12px 28px rgba(0,0,0,.10); }
        .emoji { font-size: 46px; }
        .nome { font-size: 17px; font-weight: bold; margin: 10px 0 6px; }
        .desc { color: #78716c; font-size: 14px; margin: 0; }
    </style>
</head>
<body>
    <div class="wrap">
        <div class="menu"><a href="index.php">Produtos</a><a href="categorias.php">Categorias</a></div>
        <span class="badge">Projeto 1 · Monólito PHP (tudo junto)</span>
        <h1>🗂️ Categorias</h1>
        <p class="sub">Listagem gerada por PHP, com HTML, CSS e SQL no mesmo arquivo.</p>

        <div class="grid">
            <?php foreach ($categorias as $c): ?>
                <a class="card" href="categoria.php?id=<?= (int) $c['id'] ?>">
                    <div class="emoji"><?= $c['emoji'] ?></div>
                    <p class="nome"><?= htmlspecialchars($c['nome']) ?></p>
                    <p class="desc"><?= htmlspecialchars($c['descricao']) ?></p>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</body>
</html>