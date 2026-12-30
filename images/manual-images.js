/* THORA DESIGN / Hetare-Ya — 手順画像。元PDF改訂3版の確認済み画像のみ。 */
(() => {
const groups = [
  {
    "section": "prepare",
    "heading": "Worldsプロジェクトを作成",
    "steps": [1, 2, 3, 4, 4],
    "items": [
      {
        "file": "vcc-create-new-project.png",
        "width": 1707,
        "height": 921,
        "title": "新しいプロジェクト",
        "caption": "右上の赤枠［Create New Project］をクリック。",
        "note": ""
      },
      {
        "file": "vcc-worlds-2022.png",
        "width": 1596,
        "height": 985,
        "title": "Worldsテンプレート",
        "caption": "左上の赤枠［Unity 2022 World Project］を選択します。",
        "note": ""
      },
      {
        "file": "vcc-project-name-overview.png",
        "width": 1596,
        "height": 985,
        "title": "プロジェクト名",
        "caption": "赤枠［Project Name］に任意のプロジェクト名を入力します。",
        "note": ""
      },
      {
        "file": "vcc-create-project-overview.png",
        "width": 1597,
        "height": 985,
        "title": "Create Project ボタン",
        "caption": "赤枠［Create Project］をクリックします。",
        "note": ""
      },
      {
        "file": "vcc-creating-project.png",
        "width": 1762,
        "height": 1088,
        "title": "作成中",
        "caption": "この画面ではVCCを閉じずに待つ。",
        "note": ""
      }
    ]
  },
  {
    "section": "prepare",
    "heading": "外部アセットの導入",
    "items": [
      {
        "file": "vcc-light-volumes-compact.png",
        "width": 1774,
        "height": 887,
        "title": "VRC Light Volumes",
        "caption": "VRC Light Volumesの行の右端にある［＋］をクリックします。",
        "note": ""
      },
      {
        "file": "vcc-mochie-compact.png",
        "width": 1774,
        "height": 887,
        "title": "Mochie’s Unity Shaders",
        "caption": "Mochie’s Unity Shadersの行の右端にある［＋］をクリックします。",
        "note": ""
      },
      {
        "file": "vcc-open-project-compact.png",
        "width": 1774,
        "height": 887,
        "title": "Open Project",
        "caption": "右上の赤枠［Open Project］をクリックします。",
        "note": ""
      },
      {
        "file": "unity-project-loading.png",
        "width": 1337,
        "height": 1002,
        "title": "Unityの起動中",
        "caption": "Unityが起動するまでお待ちください。PCの環境によって時間がかかる場合があります。",
        "note": ""
      },
      {
        "file": "p03-04.png",
        "width": 1263,
        "height": 819,
        "title": "Unityの初期シーン",
        "caption": "空の床と空が見えればUnityの起動完了。",
        "note": ""
      }
    ]
  },
  {
    "section": "import",
    "heading": "Hexagon_GalleryVer2.0.unitypackageをインポート",
    "items": [
      {
        "file": "hexagon-gallery-import.png",
        "width": 621,
        "height": 1022,
        "title": "ギャラリーのImport画面",
        "caption": "ギャラリー本体のパッケージを開いたら右下の［Import］。",
        "note": ""
      },
      {
        "file": "unity-thora-design-folder.png",
        "width": 2048,
        "height": 1106,
        "title": "THORA DESIGNフォルダー",
        "caption": "Project内の［THORA DESIGN］フォルダーをダブルクリックして開きます。",
        "note": ""
      },
      {
        "file": "unity-main-drag-and-drop.svg",
        "width": 2048,
        "height": 1106,
        "title": "MainをHierarchyへ移動",
        "caption": "［Main］をHierarchyの空き場所へドラッグ＆ドロップします。",
        "note": ""
      },
      {
        "file": "unity-remove-default-scene.svg",
        "width": 717,
        "height": 775,
        "title": "初期シーンを外す",
        "caption": "［VRCDefaultWorldScene］を右クリックし、［Remove Scene］をクリックします。",
        "note": ""
      },
      {
        "file": "p04-04.png",
        "width": 661,
        "height": 278,
        "title": "保存確認",
        "caption": "確認が出たら［Save］。mainシーンの削除ではない。",
        "note": ""
      }
    ]
  },
  {
    "section": "floorplan",
    "heading": "エリアの名前",
    "items": [
      {
        "file": "p05-01.png",
        "width": 2048,
        "height": 1485,
        "title": "外周の作品順",
        "caption": "Photo_outsideのAから順に並んだ展示枠と進行方向。",
        "note": "制作途中の配置案内図です。マゼンタの板は完成時の表示ではありません。"
      },
      {
        "file": "p05-02.png",
        "width": 2048,
        "height": 1122,
        "title": "外周の開始位置",
        "caption": "外周は図の左下から時計回りにA、B、C。",
        "note": "制作途中の配置案内図です。マゼンタの板は完成時の表示ではありません。"
      },
      {
        "file": "p06-01.png",
        "width": 2048,
        "height": 1136,
        "title": "内周の外側",
        "caption": "Photo_inneroutsideの開始位置Aと時計回りの進行方向。",
        "note": "制作途中の配置案内図です。"
      },
      {
        "file": "p06-02.png",
        "width": 2048,
        "height": 1101,
        "title": "内周",
        "caption": "Photo_innerの開始位置Aと時計回りの進行方向。",
        "note": "制作途中の配置案内図です。"
      }
    ]
  },
  {
    "section": "photos",
    "heading": "4K画像を取り込む",
    "items": [
      {
        "file": "p07-01.png",
        "width": 316,
        "height": 602,
        "title": "写真のProperties",
        "caption": "Projectで写真を右クリックし、メニュー下端の［Properties...］。",
        "note": ""
      },
      {
        "file": "p07-02.png",
        "width": 1235,
        "height": 1424,
        "title": "画像の最大サイズ",
        "caption": "［Max Size］を4096に変更し［Apply］。",
        "note": ""
      },
      {
        "file": "p07-03.png",
        "width": 1246,
        "height": 1517,
        "title": "テクスチャの種類",
        "caption": "必要に応じて［Sprite (2D and UI)］を選ぶ。",
        "note": ""
      }
    ]
  },
  {
    "section": "photos",
    "heading": "マテリアルに写真を割り当てる",
    "items": [
      {
        "file": "p08-01.png",
        "width": 2176,
        "height": 1360,
        "title": "外周Aの横型",
        "caption": "展示枠と同じ名前のマテリアルを赤枠で確認。",
        "note": "展示枠と対応マテリアルを示す図です。制作途中の表示を含みます。"
      },
      {
        "file": "p08-02.png",
        "width": 950,
        "height": 1328,
        "title": "マテリアルのProperties",
        "caption": "Photo_A_yokoを右クリックして［Properties...］。",
        "note": ""
      },
      {
        "file": "p09-01.png",
        "width": 2048,
        "height": 1201,
        "title": "Albedoへドラッグ",
        "caption": "展示する画像を［Main Maps］の［Albedo］左にドラッグ。",
        "note": ""
      },
      {
        "file": "p09-02.png",
        "width": 2048,
        "height": 1168,
        "title": "横型の表示結果",
        "caption": "選んだ枠にSample photoが表示された例。",
        "note": ""
      },
      {
        "file": "p09-03.png",
        "width": 353,
        "height": 88,
        "title": "Albedoの画像枠",
        "caption": "色の欄ではなく、赤枠の小さなテクスチャ欄がドロップ先。",
        "note": ""
      }
    ]
  },
  {
    "section": "photos",
    "heading": "縦型に切り替える（内周A）",
    "items": [
      {
        "file": "p10-01.png",
        "width": 472,
        "height": 453,
        "title": "縦と横のオブジェクト",
        "caption": "03-Photoから目的の区画・記号を開くとtateとyokoがある。",
        "note": ""
      },
      {
        "file": "p10-02.png",
        "width": 2048,
        "height": 928,
        "title": "横型の選択",
        "caption": "内周Aの横型をHierarchyで選んだ状態。",
        "note": ""
      },
      {
        "file": "p10-03.png",
        "width": 410,
        "height": 87,
        "title": "横型の有効チェック",
        "caption": "Photo_inner_A_yokoの左上のチェックを外す。写真は操作前。",
        "note": "横型を非表示にする前の状態です。チェックを外します。"
      },
      {
        "file": "p10-04.png",
        "width": 2048,
        "height": 919,
        "title": "縦型の表示",
        "caption": "縦型の枠に切り替わったSceneの例。",
        "note": ""
      },
      {
        "file": "p10-05.png",
        "width": 361,
        "height": 72,
        "title": "縦型の有効チェック",
        "caption": "Photo_inner_A_tateの左上のチェックを入れる。",
        "note": ""
      }
    ]
  },
  {
    "section": "photos",
    "heading": "正面写真を差し替える",
    "items": [
      {
        "file": "p11-01.png",
        "width": 459,
        "height": 114,
        "title": "額縁と写真の区別",
        "caption": "Matblackは額縁。図のPhoto_A_yokoは差し替え前の例で、正面用の完成設定ではない。",
        "note": "設定前の例です。正面用マテリアルは Photo_main_yoko にします。"
      },
      {
        "file": "p11-02.png",
        "width": 2048,
        "height": 1244,
        "title": "正面用のAlbedo",
        "caption": "Photo_main_yokoを選び、赤枠のAlbedoに写真を入れる。",
        "note": ""
      },
      {
        "file": "p11-03.png",
        "width": 2048,
        "height": 1050,
        "title": "正面の表示結果",
        "caption": "正面の大きな額にSample photoが表示された例。",
        "note": ""
      }
    ]
  },
  {
    "section": "lighting",
    "heading": null,
    "items": [
      {
        "file": "p12-01.png",
        "width": 1585,
        "height": 894,
        "title": "Lightingを開く",
        "caption": "Window → Rendering → Lightingを選択。",
        "note": ""
      },
      {
        "file": "p12-02.png",
        "width": 1018,
        "height": 1478,
        "title": "Lighting設定",
        "caption": "Sceneタブ内のLightmapper等を確認。画面の値は例。",
        "note": "設定項目の場所を示す例です。表示数値は必須条件ではありません。Realtime GIは不要ならOFF。"
      },
      {
        "file": "p12-03.png",
        "width": 299,
        "height": 52,
        "title": "Generate Lighting",
        "caption": "右下のボタンで設定済みの照明をベイク。",
        "note": ""
      }
    ]
  },
  {
    "section": "upload",
    "heading": "SDKを開いて入力",
    "items": [
      {
        "file": "p13-01.png",
        "width": 420,
        "height": 610,
        "title": "SDKのControl Panel",
        "caption": "VRChat SDK → Show Control Panel。",
        "note": ""
      },
      {
        "file": "p13-02.png",
        "width": 889,
        "height": 565,
        "title": "SDKへのログイン",
        "caption": "Authentication画面。画像の両入力欄は空欄。",
        "note": ""
      },
      {
        "file": "p13-03.png",
        "width": 861,
        "height": 741,
        "title": "Builderの入力欄",
        "caption": "ワールド名、サムネイル、説明、AI Usageの各欄。",
        "note": ""
      },
      {
        "file": "p13-04.png",
        "width": 514,
        "height": 213,
        "title": "AI Usage",
        "caption": "制作の実態に合う項目を選択する。",
        "note": ""
      }
    ]
  },
  {
    "section": "upload",
    "heading": "ビルドと送信",
    "items": [
      {
        "file": "p14-01.png",
        "width": 880,
        "height": 294,
        "title": "Layersの警告",
        "caption": "表示された場合のみ［Setup Layers for VRChat］。",
        "note": ""
      },
      {
        "file": "p14-02.png",
        "width": 876,
        "height": 321,
        "title": "Collision Matrixの警告",
        "caption": "表示された場合のみ［Setup Collision Matrix］。",
        "note": ""
      },
      {
        "file": "p14-03.png",
        "width": 652,
        "height": 236,
        "title": "衝突設定の確認",
        "caption": "内容を読んで［Do it!］。",
        "note": ""
      },
      {
        "file": "p14-04.png",
        "width": 905,
        "height": 347,
        "title": "Windowsへのアップロード",
        "caption": "対象を確認し［Build & Publish］。一般公開は別操作。",
        "note": ""
      }
    ]
  },
  {
    "section": "faq",
    "heading": "写真だけが明るすぎる",
    "items": [
      {
        "file": "p15-01.png",
        "width": 2048,
        "height": 870,
        "title": "明るすぎる展示の調整",
        "caption": "該当するArea Lightを選び、RangeやIntensityを確認して再ベイク。",
        "note": ""
      }
    ]
  },
  {
    "section": "faq",
    "heading": "写真が粗い",
    "items": [
      {
        "file": "p16-01.png",
        "width": 680,
        "height": 525,
        "title": "高解像度の選択肢",
        "caption": "元の画像に十分な解像度がある場合の8192・16384の位置。変更は任意。",
        "note": "解像度候補の例です。8K以上は必須ではありません。"
      }
    ]
  },
  {
    "section": "faq",
    "heading": "光や影が粗い",
    "items": [
      {
        "file": "p16-02.png",
        "width": 889,
        "height": 302,
        "title": "ライトマップの解像度",
        "caption": "Lightmap ResolutionとMax Lightmap Sizeの位置。写っている15・1024は入力の指定ではない。",
        "note": "設定項目の位置を示す例です。図の数値をそのまま指定する必要はありません。"
      }
    ]
  }
];
const style = document.createElement('style');
style.textContent = ".manual-figures{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:14px;margin:24px 0 34px}.manual-figures figure{margin:0;padding:12px;border:1px solid var(--line);border-radius:8px;background:#161b22}.manual-figures figure.wide{grid-column:1/-1}.manual-figures img{display:block;width:auto;max-width:100%;height:auto;margin:auto;border-radius:4px}.manual-figures figcaption{margin-top:10px;font-size:14px;color:var(--muted);line-height:1.6}.manual-figures strong{display:block;color:var(--text);margin-bottom:3px}.manual-figures .figure-note{display:block;color:var(--accent);margin-top:5px;font-size:12px}.manual-back{color:var(--accent);font-size:13px}.manual-figures figure a:focus-visible{outline:2px solid var(--accent)}";
style.textContent += `
.manual-step-image{margin:10px 0 26px;max-width:580px;line-height:1.55}
.manual-step-image a{display:block;position:relative;width:fit-content;max-width:100%}
.manual-step-image a:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.manual-step-image img{display:block;max-width:100%;height:auto;border-radius:5px}
.manual-step-image figcaption{margin-top:6px;font-size:14px;color:var(--muted)}
.manual-step-image .click-hand{position:absolute;left:60%;top:43%;width:13%;height:auto;pointer-events:none;filter:drop-shadow(0 1px 2px #0006)}
`;
document.head.append(style);

// The hand is positioned relative to the original Create Project screenshot.
function addClickHand(link) {
 const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
 icon.setAttribute('class','click-hand');
 icon.setAttribute('aria-hidden','true');
 icon.setAttribute('viewBox','0 0 60 56');
 icon.innerHTML = '<g stroke-linecap="round" stroke-linejoin="round" stroke-width="3">' +
  '<path d="M12 3l2 6M4 13l5 2M4 25l5-3M23 4l-2 5M31 12l-5 3" fill="none" stroke="#ffdd76"/>' +
  '<path d="M27 35L14 19c-3-5 3-9 7-5l10 12c-1-5 4-7 7-4 0-4 5-5 8-2 2-3 6-2 8 2 5 9 2 16 2 20L40 54c-7-5-15-6-20-12-4-5 0-9 7-7Z" fill="white" stroke="#17202a"/>' +
  '</g>';
 link.append(icon);
}
const header=document.querySelector('header .inner');
if(header){const home=document.createElement('a');home.href='/';home.className='manual-back';home.textContent='製品一覧';home.setAttribute('aria-label','THORA DESIGN / Hetare-Ya 製品マニュアル一覧へ戻る');header.insertBefore(home,header.querySelector('.search'))}
for (const group of groups) {
 const section=document.getElementById(group.section); if(!section)continue;
 let before=null, steps=null;
 if(group.heading){const h=[...section.querySelectorAll('h2')].find(v=>v.textContent.trim()===group.heading);if(!h)continue;let n=h.nextElementSibling;
 if(group.steps && n?.tagName==='OL' && group.steps.length===group.items.length &&
    group.steps.every(step=>n.children[step-1])) steps=n.children;
 while(n&&n.tagName!=='H2')n=n.nextElementSibling;before=n;}
 const panel=document.createElement('div');panel.className='manual-figures';panel.setAttribute('aria-label','操作画面の参考図');
 for(const [index,item] of group.items.entries()){
  const fig=document.createElement('figure');if(item.width>=800)fig.className='wide';
  const link=document.createElement('a');link.href='images/'+item.file;link.target='_blank';link.rel='noopener';link.setAttribute('aria-label',item.title+'（別タブで拡大）');
  const im=document.createElement('img');im.src=link.href;im.width=item.width;im.height=item.height;im.loading='lazy';im.decoding='async';im.alt=item.title;link.append(im);fig.append(link);
  if(item.clickTarget) addClickHand(link);
  const cap=document.createElement('figcaption');
  if(steps){
   fig.className='manual-step-image';
   cap.textContent=item.caption;
   fig.append(cap);
   steps[group.steps[index]-1].append(fig);
   continue;
  }
  const title=document.createElement('strong');title.textContent=item.title;cap.append(title,document.createTextNode(item.caption));if(item.note){const span=document.createElement('span');span.className='figure-note';span.textContent=item.note;cap.append(span)}fig.append(cap);panel.append(fig)
 }
 if(!steps) section.insertBefore(panel,before)
}
const notice=document.querySelector('#welcome .note');if(notice){notice.replaceChildren();const s=document.createElement('strong');s.textContent='このページについて';notice.append(s,document.createElement('br'),document.createTextNode('PDF改訂3版を基にしたWeb版です。操作画面をクリックすると拡大できます。配布ファイルの最終構成は確認後に更新します。開発中の試験用シェーダーは必須手順に含めていません。'))}
})();
