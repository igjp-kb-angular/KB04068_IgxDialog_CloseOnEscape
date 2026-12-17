# IgxDialog: ESC キーを押下してダイアログを閉じる

IgxDialog を、ESC キーの押下で閉じられるようにするサンプルです。
`igx-dialog` の `closeOnEscape` プロパティを `true` にすると、表示されているダイアログを ESC キーで閉じることができます。

詳しい解説は、KB 記事「[IgxDialog: ESC キーを押下してダイアログを閉じる](https://kb.jp.infragistics.com/?p=4068)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-dialog` に `[closeOnEscape]="true"` を指定し、ボタンで `open()` を呼んでダイアログを開きます。
- [src/app/home/home.ts](src/app/home/home.ts): OK ボタンの `rightButtonSelect` イベントのハンドラーで、ダイアログを閉じています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
