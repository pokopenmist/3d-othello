# 3D Othello / 3Dオセロ

美しい3Dグラフィックで楽しむオセロゲームです。

![3D Othello](https://img.shields.io/badge/Game-Othello-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🎮 Features / 特徴

- **3D視点**: ボードが斜めに傾いた立体的なビュー
- **リアルな石のデザイン**: グラデーションと光沢効果で立体感を表現
- **滑らかなアニメーション**: 石を置く時の落下と、ひっくり返す時の回転
- **ヒント表示**: 置ける場所が光ってパルスするので分かりやすい
- **リアルタイムスコア**: 白黒の石の数を常時表示
- **レスポンシブデザイン**: スマートフォンでも快適にプレイ可能

## 🚀 Demo / デモ

[Play 3D Othello](https://your-username.github.io/3d-othello/)

## 📦 Installation / インストール

### GitHub Pages でホスティング

1. このリポジトリをフォークまたはクローン
2. GitHub の Settings → Pages へ移動
3. Source を「Deploy from a branch」に設定
4. Branch を「main」、フォルダを「/ (root)」に設定
5. Save をクリック

数分後、`https://your-username.github.io/3d-othello/` でアクセス可能になります。

### ローカルで実行

```bash
# リポジトリをクローン
git clone https://github.com/your-username/3d-othello.git

# ディレクトリに移動
cd 3d-othello

# ローカルサーバーで起動（Python 3の場合）
python -m http.server 8000

# または（Node.jsの場合）
npx serve
```

ブラウザで `http://localhost:8000` を開きます。

## 🎯 How to Play / 遊び方

1. 黒が先手でスタート
2. 自分の石で相手の石を挟める場所にのみ置けます
3. 挟まれた石は自分の色にひっくり返ります
4. 置ける場所がない場合はパス
5. 両者とも置けなくなったらゲーム終了
6. 石の多い方が勝ち！

## 🛠️ Tech Stack / 技術スタック

- HTML5
- CSS3 (3D Transforms, Animations, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- Google Fonts (Orbitron, Rajdhani)

## 📁 File Structure / ファイル構成

```
3d-othello/
├── index.html    # メインHTML
├── style.css     # スタイルシート
├── game.js       # ゲームロジック
└── README.md     # このファイル
```

## 📱 Browser Support / 対応ブラウザ

- Chrome (推奨)
- Firefox
- Safari
- Edge

## 📄 License / ライセンス

MIT License

## 🙏 Credits / クレジット

Made with ❤️ using Claude AI
