# [Ignite UI for Angular 10.2 新機能] PositionSettingsターゲットプロパティは非推奨になり、OverlaySettingsに移動しました

IgxOverlayService で、ボタンの近くにカードを表示するときの、位置の指定方法を示すサンプルです。

旧版では、表示の基準になる要素 (`target`) を `PositionSettings` に指定していました。この `target` は非推奨になり、`OverlaySettings` の `target` に指定するようになりました。
このサンプルでは、`OverlaySettings` の `target` にボタンの要素を指定し、`ConnectedPositioningStrategy` を位置の戦略にして、ボタンの下にカードを表示します。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] PositionSettingsターゲットプロパティは非推奨になり、OverlaySettingsに移動しました](https://kb.jp.infragistics.com/?p=4567)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `OverlaySettings` に `target` と `positionStrategy` を指定し、`IgxOverlayService` の `attach` と `show` でカードを表示しています。
- [src/app/overlay-card/overlay-card.ts](src/app/overlay-card/overlay-card.ts): オーバーレイとして表示するカードのコンポーネントです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
