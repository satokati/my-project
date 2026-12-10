# 日本語タイピングゲーム

ブラウザ版とWindows exe版を収録した、制限時間60秒の日本語タイピングゲームです。

## ブラウザで遊ぶ

`index.html` をブラウザで開いてください。

## Windowsアプリとして起動する

```bash
npm install
npm start
```

## Windows用インストーラーを作成する

```bash
npm install
npm run build
```

生成物は `dist/日本語タイピングゲーム-1.0.0-setup.exe` です。

> Windows以外の環境では、ビルド時に`electron-builder`のクロスビルド設定やWineが必要になる場合があります。
