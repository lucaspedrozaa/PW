<?php
// PROJETO 1 — Detalhe da categoria + produtos dela (tudo junto).
$pdo = new PDO('sqlite:' . __DIR__ . '/data/loja.sqlite');

$id = (int) ($_GET['id'] ?? 0);

$stmt = $pdo->prepare("SELECT * FROM categorias WHERE id = ?");
$stmt->execute([$id]);
$categoria = $stmt->fetch(PDO::FETCH_ASSOC);

// Categoria inexistente: 404 aqui mesmo, no meio do arquivo.
if (!$categoria) {
    http_response_code(404);
    echo "<p style='font-family:Arial'>Categoria não encontrada. <a href='categorias.php'>Voltar</a></p>";
    exit;
}

// O nome da categoria é o mesmo valor da coluna `categoria` em `produtos`.
$stmt = $pdo->prepare("SELECT id, nome, preco, emoji FROM produtos WHERE categoria = ? ORDER BY id");
$stmt->execute([$categoria['nome']]);
$produtos = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($categoria['nome']) ?> — Monólito PHP</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: #1c1917; background: #f5f5f4; padding: 32px 20px; }
        .wrap { max-width: 960px; margin: 0 auto; }
        .menu a { display: inline-block; margin-right: 8px; padding: 6px 14px; border-radius: 8px; background: #fff; border: 1px solid #e7e5e4; color: #b45309; text-decoration: none; font-weight: bold; }
        .badge { display: inline-block; margin-top: 16px; padding: 6px 12px; border-radius: 999px; background: #fef3c7; color: #b45309; font-weight: bold; font-size: 13px; }
        a.voltar { display: block; margin: 16px 0; color: #b45309; text-decoration: none; font-weight: bold; }
        .detalhe { display: flex; gap: 24px; align-items: center; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 30px; }
        .detalhe .emoji { font-size: 80px; }
        h1 { margin: 0 0 8px; font-size: 26px; }
        .desc { color: #57534e; margin: 0; }
        h2 { margin: 28px 0 14px; }
        .grid { display: grid; gap: 18px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
        .card { display: block; text-decoration: none; color: inherit; background: #fff; border: 1px solid #e7e5e4; border-radius: 14px; padding: 22px; }
        .card:hover { box-shadow: 0 12px 28px rgba(0,0,0,.10); }
        .card .emoji { font-size: 46px; }
        .nome { font-size: 17px; font-weight: bold; margin: 10px 0 6px; }
        .preco { font-size: 18px; color: #16a34a; font-weight: bold; margin: 0; }
    </style>
</head>
<body>
    <div class="wrap">
        <div class="menu"><a href="index.php">Produtos</a><a href="categorias.php">Categorias</a></div>
        <span class="badge">Projeto 1 · Monólito PHP (tudo junto)</span>
        <a class="voltar" href="categorias.php">← Voltar para categorias</a>

        <div class="detalhe">
            <div class="emoji"><?= $categoria['emoji'] ?></div>
            <div>
                <h1><?= htmlspecialchars($categoria['nome']) ?></h1>
                <p class="desc"><?= htmlspecialchars($categoria['descricao']) ?></p>
            </div>
        </div>

        <h2>Produtos desta categoria</h2>
        <div class="grid">
            <?php foreach ($produtos as $p): ?>
                <a class="card" href="produto.php?id=<?= (int) $p['id'] ?>">
                    <div class="emoji"><?= $p['emoji'] ?></div>
                    <p class="nome"><?= htmlspecialchars($p['nome']) ?></p>
                    <p class="preco">R$ <?= number_format($p['preco'], 2, ',', '.') ?></p>
                </a>
            <?php endforeach; ?>
            <?php if (!$produtos): ?>
                <p>Nenhum produto nesta categoria.</p>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>