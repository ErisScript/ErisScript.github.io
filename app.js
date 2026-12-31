// ErisScript Official Website & Integrated Package Registry Portal

import { STD_API_ROWS, WGPU_API_ROWS, WGPUI_API_ROWS, ERITEN_API_ROWS } from "./api-data.js";

const ORG_URL = "https://github.com/ErisScript";
const REGISTRY_RAW_INDEX = "https://raw.githubusercontent.com/ErisScript/eris-registry/main/index.json";
const REGISTRY_RAW_SEARCH = "https://raw.githubusercontent.com/ErisScript/eris-registry/main/site/data/search.json";

// ==================== Verified v1.3.3 Benchmark Data ====================
// Linux x64 (Ubuntu 24.04 VM), eris 1.3.3 --release (ERIS_NO_CACHE=1) vs rustc -O vs gcc -O3.
// Interleaved round-robin after 1 warmup (structs: 9 runs, others: 5 runs).
const BENCH_DATA = [
  { name: "structs (Vec3[10]×50M)", eris: 0.1845, sd: 0.0075, min: 0.1779, max: 0.2037, rust: 0.3193, c: 0.1859, vsRust: "1.73×",  vsC: "1.01×",  ct: "0.142s", size: "113,912 / 100,496 B", tone: "success", noteJa: "1.73× vs Rust（TBAA LICM/SIMD）", noteEn: "1.73× vs Rust (TBAA LICM/SIMD)" },
  { name: "intloop (10⁸)",          eris: 0.5564, sd: 0.0158, min: 0.5287, max: 0.5708, rust: 0.6199, c: 0.6425, vsRust: "1.11×",  vsC: "1.15×",  ct: "0.101s", size: "113,912 / 100,496 B", tone: "success", noteJa: "1.11× vs Rust（urem 高速経路）", noteEn: "1.11× vs Rust (urem fast path)" },
  { name: "sieve (10×10⁷)",         eris: 0.5292, sd: 0.0471, min: 0.5150, max: 0.6249, rust: 0.5479, c: 0.5491, vsRust: "1.04×",  vsC: "1.04×",  ct: "0.105s", size: "113,912 / 100,496 B", tone: "muted",   noteJa: "1.04×（誤差範囲・同等）", noteEn: "1.04× (within noise)" },
  { name: "strings (300×800KB)",    eris: 0.2977, sd: 0.0727, min: 0.2876, max: 0.4255, rust: 0.8915, c: 0.6257, vsRust: "2.99×",  vsC: "2.10×",  ct: "0.117s", size: "118,008 / 104,592 B", tone: "success", noteJa: "2.99× vs Rust（遅延分割ビュー）", noteEn: "2.99× vs Rust (lazy split view)" },
  { name: "fib(40) [CLI arg]",      eris: 0.0143, sd: 0.0003, min: 0.0139, max: 0.0147, rust: 0.4220, c: 0.3503, vsRust: "29.50×", vsC: "24.49×", ct: "0.231s", size: "134,608 / 116,952 B", tone: "info",    noteJa: "29.50× vs Rust（漸化式変換）", noteEn: "29.50× vs Rust (recurrence opt)" },
  { name: "hello (startup only)",   eris: 0.0025, sd: 0.0003, min: 0.0023, max: 0.0031, rust: 0.0027, c: 0.0022, vsRust: "—",      vsC: "—",      ct: "0.090s", size: "113,912 / 100,496 B", tone: "muted",   noteJa: "起動遅延のみ（98.1 KB strip）", noteEn: "Startup only (98.1 KB strip)" },
];

// ==================== Verified Code Snippets ====================
const CODE = {
  heroHello: `struct Vec3 {
  x: float;
  y: float;
  z: float;
}

function dot(a: Vec3, b: Vec3): float {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

const a: Vec3 = { x: 1.0, y: 2.0, z: 3.0 };
const b: Vec3 = { x: 4.0, y: 5.0, z: 6.0 };
console.log(\`dot = \${dot(a, b)}\`); // dot = 32`,
  heroCli: `# Build & run natively with LLVM 18
$ eris build hello.ers --release -o hello
$ ./hello
hello

# Run test suites & type check
$ eris test
$ eris check src/main.ers

# Search & install from official registry
$ eris search eris-wgpu
$ eris install -r eris.toml`,
  heroWasm: `# Compile pure ErisScript to WebAssembly
$ eris build core.ers --target wasm32 --release -o core.wasm

# Use the built module from browser, Zed, or VS Code
$ ls -lh core.wasm
-rwxr-xr-x 1 user user 2.1K core.wasm`,
  jsxShort: `// JSX lowers directly to chained methods (zero VDOM)
const testsSig = signal(92);
const statusLabel = computed(() => \`TESTS: \${testsSig.get()}/92 PASS\`);

function buildJsxDashboard(): UiNode {
  return (
    <Window
      title="ErisScript v1.3.3  //  std:ui + wgpu-native"
      width={960} height={600} padding={20} gap={12}
      bg="#0F172A" borderColor="#334155" borderWidth={1} radius={14}
    >
      <HStack height={144} gap={14}>
        <Card flex={3} padding={18} gap={10} bg="#162033" radius={12}>
          <Text text="ErisScript v1.3.3" fontSize={22} color="#F8FAFC" />
          <Text text="Self-hosted LLVM 18 AOT / Zero Rust / WebGPU UI" fontSize={12} color="#94A3B8" />
          <HStack height={38} gap={12}>
            <Button width={196} height={38} text="eris build --release" bg="#F43F5E" color="#FFFFFF" radius={8} />
            <Badge width={156} height={28} text="ALL-IN-ONE PKG" bg="#2A1626" color="#FB7185" radius={14} />
          </HStack>
        </Card>
        <Card flex={2} padding={16} gap={8} bg="#162033" radius={12}>
          <Text text="Release Health" fontSize={14} color="#CBD5E1" />
          <Badge height={26} text={statusLabel.get()} bg="#132A24" color="#34D399" radius={13} />
          <Badge height={26} text="structs vs Rust: 1.73x" bg="#14233A" color="#60A5FA" radius={13} />
        </Card>
      </HStack>
    </Window>
  );
}`,
  chainShort: `// Fluent chained-method API (produces the EXACT same UiNode tree)
function buildChainedDashboard(): UiNode {
  return Window()
    .title("ErisScript v1.3.3  //  std:ui + wgpu-native")
    .width(960).height(600).padding(20).gap(12)
    .bg("#0F172A").borderColor("#334155").borderWidth(1).radius(14)
    .child(
      HStack().height(144).gap(14)
        .child(
          Card().flex(3).padding(18).gap(10).bg("#162033").radius(12)
            .child(Text().text("ErisScript v1.3.3").fontSize(22).color("#F8FAFC"))
            .child(Text().text("Self-hosted LLVM 18 AOT / Zero Rust / WebGPU UI").fontSize(12).color("#94A3B8"))
            .child(
              HStack().height(38).gap(12)
                .child(Button().width(196).height(38).text("eris build --release").bg("#F43F5E").color("#FFFFFF").radius(8))
                .child(Badge().width(156).height(28).text("ALL-IN-ONE PKG").bg("#2A1626").color("#FB7185").radius(14))
            )
        )
        .child(
          Card().flex(2).padding(16).gap(8).bg("#162033").radius(12)
            .child(Text().text("Release Health").fontSize(14).color("#CBD5E1"))
            .child(Badge().height(26).text(statusLabel.get()).bg("#132A24").color("#34D399").radius(13))
            .child(Badge().height(26).text("structs vs Rust: 1.73x").bg("#14233A").color("#60A5FA").radius(13))
        )
    );
}`,
  wgpuBuild: `# 1. Compile the thin wgpu-native bridge (WGSL SDF + RGBA readback)
gcc -O2 -I /path/to/wgpu-native/include -c examples/wgpu_ui_bridge.c -o /tmp/wgpu_ui_bridge.o
ar rcs /tmp/libwgpu_ui_bridge.a /tmp/wgpu_ui_bridge.o

# 2. Build examples/wgpu_ui_app.ers natively with ErisScript
eris build examples/wgpu_ui_app.ers --release \\
  -I /path/to/wgpu-native/include -I examples \\
  -L /path/to/wgpu-native/lib -L /tmp \\
  --link wgpu_ui_bridge --link wgpu_native \\
  -o /tmp/wgpu_ui_app

# 3. Render 960x600 PNG using Vulkan + pure ErisScript PNG encoder
LD_LIBRARY_PATH=/path/to/wgpu-native/lib /tmp/wgpu_ui_app docs/images/wgpu_ui_demo.png`,
  httpEx: `import { HttpServer, HttpRouter, HttpRequest, HttpResponse } from "std:http";

const router = new HttpRouter()
  .get("/ping", (req: HttpRequest): HttpResponse => HttpResponse.text("pong"))
  .get("/api/info", (req: HttpRequest): HttpResponse =>
    HttpResponse.json('{"lang":"ErisScript","version":"1.3.3"}')
  )
  .post("/echo", (req: HttpRequest): HttpResponse => HttpResponse.text(req.body));

const server = HttpServer.bind("127.0.0.1", 8080);
console.log(\`listening on :\${server.localPort()}\`);
server.serve((req: HttpRequest): HttpResponse => router.handle(req));`,
  syncEx: `import { Mutex, atomic } from "std:sync";

const counter = new Mutex<int>(0);

async function worker(steps: int): int {
  let local = 0;
  for (let i = 0; i < steps; i++) {
    local += i;
  }
  return counter.update((v: int): int => v + local);
}

const results = await Promise.all([worker(10000), worker(20000)]);
console.log(atomic(() => counter.get()));`,
  wasmEx: `import { WasmInstance } from "std:wasm";

// Load any .wasm module with deterministic fuel & memory limits
const mod = WasmInstance.fromFile("./math.wasm", 10000, 1);
console.log(mod.call("add", [17, 25]));  // 42
mod.writeString(0, "eris-wasm");
console.log(mod.readString(0, 9));       // eris-wasm
console.log(mod.remainingFuel() > 0);    // true
mod.close();`,
  wgpuiEx: `import { VStack, Card, HStack, Button, Badge, Text, wgpuiInit, WindowOptions } from "wgpui-kit";

const ui = (
  <VStack w={480} h={180} p={20} gap={12}>
    <Card>
      <Text text="wgpui-kit + eris-wgpu" />
      <HStack gap={8}>
        <Button label="Deploy" variantName="primary" />
        <Badge label="v0.1.0" variantName="outline" />
      </HStack>
    </Card>
  </VStack>
);

const app = wgpuiInit();
const win = app.openWindow(new WindowOptions("Demo", 480, 180));
win.captureToPng(ui, "out.png");`,
};

// ==================== Translations (JA / EN) ====================
const I18N = {
  ja: {
    "nav.home": "ホーム",
    "nav.docs": "ドキュメント",
    "nav.registry": "レジストリ",
    "nav.examples": "作例",
    "nav.benchmarks": "ベンチマーク",
    "hero.title": "JavaScript の構文のまま、ネイティブへ。",
    "hero.lead": "静的型付け・LLVM 18 AOT コンパイル・完全セルフホスト言語。VM も JIT も挟まず機械語と WebAssembly へ直接変換し、仮想 DOM なしの JSX で wgpu-native UI や 2D ゲームも構築できます。",
    "hero.ctaDocs": "ドキュメントを読む",
    "hero.ctaRegistry": "パッケージを探す",
    "hero.ctaDownload": "v1.3.3 ダウンロード",
    "spec.aot": "ネイティブ AOT &amp; Wasm32",
    "spec.size": "hello stripped（非 strip 111.2 KB）",
    "spec.tests": "言語テスト &amp; 固定点 stage2=stage3",
    "spec.structs": "structs vs Rust（v1.3.3 TBAA 最適化）",
    "eco.title": "エコシステム",
    "eco.desc": "ErisScript Organization で管理する公式リポジトリ群。",
    "eco.compiler": "セルフホストコンパイラ・C11 ランタイム・21 標準モジュール",
    "eco.wgpu": "wgpu-native 2D GPU 描画ライブラリ（事前コンパイル済みブリッジ同梱）",
    "eco.wgpui": "ハイブリッド即時/保持型 GPU UI ツールキット（30+ コンポーネント・JSX 対応）",
    "eco.eriten": "Ebiten v2 互換 2D ゲームエンジン（テキスト・ベクタ・オーディオ）",
    "eco.editors": "VS Code / Open VSX / Zed / Neovim 公式拡張（Wasm コア搭載）",
    "eco.registry": "SHA-256 検証付き公式パッケージインデックス",
    "showcase.title": "std:ui + wgpu-native GUI デモ",
    "showcase.desc": "JSX 構文とチェーンメソッド構文の両方で同一のダッシュボードツリーを構築し、実機 wgpu-native（Vulkan / WGSL SDF シェーダ）で描画した実際のキャプチャです。クリックで拡大表示できます。",
    "showcase.more": "作例を見る →",
    "tab.chain": "チェーンメソッド",
    "tab.build": "ビルド手順",
    "features.title": "設計と特長",
    "features.desc": "書きやすさと低レイヤ性能を両立するためのアーキテクチャ。",
    "feat.1.t": "ネイティブ AOT コンパイル",
    "feat.1.d": "LLVM 18 で直接機械語を生成。VM・JIT・JS エンジン不要で、<code>hello</code> は <code>strip</code> 後 <code>98.1 KB</code>（非 strip <code>111.2 KB</code>）。",
    "feat.2.t": "厳格な静的型付け",
    "feat.2.d": "<code>any</code> / <code>unknown</code> / <code>undefined</code> を廃止。<code>T?</code>・<code>struct</code>（値型）・単相化ジェネリクスを搭載。",
    "feat.3.t": "仮想 DOM なし JSX",
    "feat.3.d": "JSX をパーサー段階で <code>.prop()</code> / <code>.child()</code> のチェーンメソッドへ直接展開。<code>wgpu-native</code> や DOM に最適。",
    "feat.4.t": "Wasm 出力 & 直接 import",
    "feat.4.d": "<code>--target wasm32</code> でブラウザ・エディタ拡張を出力可能。さらに燃料制限付きで外部 <code>.wasm</code> を直接インポートできます。",
    "feat.5.t": "C 相互運用 & 自動メモリ管理",
    "feat.5.d": "<code>import { ... } from \"c:header.h\"</code> で C ヘッダを直接読込。参照カウント＋適応的循環参照回収でリークを解消。",
    "feat.6.t": "完全セルフホスト & 公式レジストリ",
    "feat.6.d": "ErisScript 自身＋最小 C11 ランタイムで構成（脱 Rust 完了）。<code>eris test</code> / <code>search</code> / <code>install -r</code> / <code>update</code> を標準装備。",
    "homeBench.title": "Linux x64 マイクロベンチマーク（v1.3.3）",
    "homeBench.desc": "5 つの小さなマイクロベンチマーク＋起動時間・サイズのラウンドロビン交互計測（rustc -O / gcc -O3 比較、中央値 ± 標準偏差）。あらゆる処理で Rust/C を上回るという主張ではありません。",
    "homeBench.more": "詳細データ・技術検証メモ →",
    "docs.title": "ドキュメント",
    "docs.subtitle": "インストールから CLI、言語仕様、eris.toml、標準ライブラリ、C / wgpu-native / Wasm 連携まで。",
    "doc.nav.quickstart": "クイックスタート",
    "doc.nav.cli": "CLI & オプション",
    "doc.nav.lang": "言語仕様・JSX",
    "doc.nav.toml": "eris.toml 設定",
    "doc.nav.std": "標準ライブラリ",
    "doc.nav.interop": "C / wgpu / Wasm",
    "doc.nav.publish": "パッケージ公開",
    "reg.title": "パッケージレジストリ",
    "reg.subtitle": "公式レジストリ ErisScript/eris-registry を公式サイト内に統合。GitHub Releases と SHA-256 で検証されたパッケージを <code>eris install &lt;name&gt;</code> で即座に導入できます。",
    "reg.searchPlaceholder": "パッケージ名・説明・キーワードで検索…",
    "reg.publishBtn": "パッケージを公開",
    "reg.emptyTitle": "該当するパッケージがまだありません",
    "reg.emptyDesc": "<a class=\"inline-link\" href=\"https://github.com/ErisScript/eris-registry\" target=\"_blank\" rel=\"noreferrer\">ErisScript/eris-registry</a> へ Pull Request を送ることでパッケージを公開できます。",
    "reg.guideBtn": "公開ガイド（CONTRIBUTING.md）",
    "ex.title": "作例・wgpu-native ショーケース",
    "ex.subtitle": "実際の wgpu-native 描画キャプチャ、JSX / チェーンメソッド両対応コード、HTTP サーバー、非同期同期プリミティブ、Wasm 連携の例。",
    "ex.wgpu.desc": "JSX 構文とチェーンメソッド構文の両方で完全に同一の UiNode ツリー（48 ノード）を生成し、<code>renderToString(jsx) === renderToString(chained)</code> を実行時検証。Vulkan（llvmpipe / 実 GPU）+ WGSL SDF シェーダでオフスクリーン描画し、純 ErisScript PNG エンコーダで保存した実画像です。",
    "ex.wgpui.desc": "Neutral Zinc shadcn テーマ・TitleBar・Sidebar・Tabs・Form Controls・DataTable・埋め込み <code>WgpuSurface</code>・<code>CanvasElement</code> を 1080×700 PNG として実機 Vulkan 描画したキャプチャです。",
    "ex.http.desc": "<code>HttpRouter</code> のチェーンメソッド API で GET/POST ルートを簡潔に定義できます。",
    "ex.sync.desc": "独自構文なしで安全な共有状態とマルチコア並列処理を書けます。",
    "ex.wasm.desc": "ネイティブ実行ファイルから外部 <code>.wasm</code> を直接呼び出し、燃料（fuel）制限やメモリ上限も制御可能です。",
    "bench.title": "マイクロベンチマーク（v1.3.3）",
    "bench.subtitle": "Linux x64（Ubuntu 24.04 VM）上で 5 つの小さなマイクロベンチマーク＋起動時間・サイズを交互計測した中央値 ± 標準偏差（min–max）。<code>structs</code> は 9 回、その他は 5 回（<code>rustc -O</code> / <code>gcc -O3</code> 比較）。あらゆる処理で Rust / C を上回るという主張ではありません。",
    "bench.tableTitle": "詳細データ（Linux x64 · v1.3.3）",
    "th.bench": "ベンチマーク",
    "th.vsRust": "Rust 比",
    "th.vsC": "C 比",
    "th.compile": "コンパイル",
    "th.size": "非 strip / strip",
    "bench.note": "完全な計測ログ・objdump -d 抜粋・過去バージョンの記録は",
    "bench.noteEnd": "を参照してください。",
  },
  en: {
    "nav.home": "Home",
    "nav.docs": "Docs",
    "nav.registry": "Registry",
    "nav.examples": "Examples",
    "nav.benchmarks": "Benchmarks",
    "hero.title": "JavaScript syntax, native speed.",
    "hero.lead": "A statically typed, LLVM 18 AOT-compiled, fully self-hosted language. Compiles straight to native machine code and WebAssembly with zero VM, zero JIT, zero Rust, and zero-VDOM JSX for wgpu-native UIs and 2D games.",
    "hero.ctaDocs": "Read Docs",
    "hero.ctaRegistry": "Browse Registry",
    "hero.ctaDownload": "Download v1.3.3",
    "spec.aot": "Native AOT &amp; Wasm32",
    "spec.size": "hello stripped (111.2 KB unstripped)",
    "spec.tests": "Language tests &amp; fixed-point stage2=stage3",
    "spec.structs": "structs vs Rust (v1.3.3 TBAA)",
    "eco.title": "Ecosystem",
    "eco.desc": "Official repositories maintained under the ErisScript Organization.",
    "eco.compiler": "Self-hosted compiler, C11 runtime, and 21 standard modules",
    "eco.wgpu": "wgpu-native 2D GPU renderer with precompiled bridge",
    "eco.wgpui": "Hybrid immediate/retained GPU UI toolkit (30+ components, JSX)",
    "eco.eriten": "Ebiten v2-compatible 2D game engine (text, vector, audio)",
    "eco.editors": "VS Code / Open VSX / Zed / Neovim extensions (Wasm core)",
    "eco.registry": "SHA-256 verified official package index",
    "showcase.title": "std:ui + wgpu-native GUI Demo",
    "showcase.desc": "Both JSX and fluent chained methods construct the exact same dashboard tree, rendered on a real wgpu-native Vulkan device with a WGSL SDF shader. Click the image to enlarge.",
    "showcase.more": "View Examples →",
    "tab.chain": "Chained Methods",
    "tab.build": "Build & Run",
    "features.title": "Architecture & Features",
    "features.desc": "Designed for JavaScript familiarity with systems-level performance.",
    "feat.1.t": "Native AOT Compilation",
    "feat.1.d": "Generates machine code directly via LLVM 18. No VM or JIT — <code>hello</code> is <code>98.1 KB</code> stripped (<code>111.2 KB</code> unstripped).",
    "feat.2.t": "Strict Static Typing",
    "feat.2.d": "No <code>any</code>, <code>unknown</code>, or <code>undefined</code>. Safe <code>T?</code> nullables, C-compatible value <code>struct</code>s, and monomorphized generics.",
    "feat.3.t": "Zero-VDOM JSX",
    "feat.3.d": "JSX lowers directly in the parser to <code>.prop()</code> / <code>.child()</code> fluent method chains — ideal for <code>wgpu-native</code> and DOM.",
    "feat.4.t": "Wasm32 Output & Import",
    "feat.4.d": "Compile to browser or editor extensions via <code>--target wasm32</code>, and import external <code>.wasm</code> modules with fuel metering.",
    "feat.5.t": "C Interop & Automatic Memory",
    "feat.5.d": "Directly <code>import</code> C headers (<code>c:header.h</code>). RC plus adaptive cycle collection eliminates Linux memory leaks.",
    "feat.6.t": "Self-hosted & Official Registry",
    "feat.6.d": "Built in ErisScript + minimal C11 runtime (zero Rust). Ships with <code>eris test</code>, <code>search</code>, <code>install -r</code>, and <code>update</code>.",
    "homeBench.title": "Linux x64 Microbenchmarks (v1.3.3)",
    "homeBench.desc": "Interleaved round-robin runs (median ± sd vs rustc -O & gcc -O3) across 5 small microbenchmarks plus startup/size — NOT a claim of universal superiority over Rust/C.",
    "homeBench.more": "Full stats & technical notes →",
    "docs.title": "Documentation",
    "docs.subtitle": "Installation, CLI reference, language specification, eris.toml, standard library, C / wgpu-native / Wasm interop, and publishing packages.",
    "doc.nav.quickstart": "Quickstart",
    "doc.nav.cli": "CLI & Flags",
    "doc.nav.lang": "Language & JSX",
    "doc.nav.toml": "eris.toml Config",
    "doc.nav.std": "Standard Library",
    "doc.nav.interop": "C / wgpu / Wasm",
    "doc.nav.publish": "Publishing",
    "reg.title": "Package Registry",
    "reg.subtitle": "Integrated directly from ErisScript/eris-registry. Install SHA-256 verified packages with <code>eris install &lt;name&gt;</code>.",
    "reg.searchPlaceholder": "Search packages by name, description, or keyword…",
    "reg.publishBtn": "Publish a Package",
    "reg.emptyTitle": "No matching packages yet",
    "reg.emptyDesc": "Submit packages via Pull Request to <a class=\"inline-link\" href=\"https://github.com/ErisScript/eris-registry\" target=\"_blank\" rel=\"noreferrer\">ErisScript/eris-registry</a>.",
    "reg.guideBtn": "Publishing Guide (CONTRIBUTING.md)",
    "ex.title": "Examples & wgpu-native Showcase",
    "ex.subtitle": "Real wgpu-native GPU capture, identical JSX and chained-method trees, HTTP router, async synchronization, and Wasm embedding.",
    "ex.wgpu.desc": "Builds the exact same 48-node UiNode tree with both JSX and chained methods, asserts <code>renderToString(jsx) === renderToString(chained)</code>, renders via Vulkan + WGSL SDF shader, and writes the PNG using a pure ErisScript encoder.",
    "ex.wgpui.desc": "Real Vulkan 1080×700 capture showcasing Neutral Zinc shadcn theme, TitleBar, Sidebar, Tabs, Form Controls, DataTable, embedded <code>WgpuSurface</code>, and <code>CanvasElement</code>.",
    "ex.http.desc": "Define GET/POST routes concisely with the fluent <code>HttpRouter</code> API.",
    "ex.sync.desc": "Write safe shared state and multicore concurrency with zero custom syntax.",
    "ex.wasm.desc": "Invoke external <code>.wasm</code> modules from native code with fuel metering and memory limits.",
    "bench.title": "Microbenchmarks (v1.3.3)",
    "bench.subtitle": "Median ± stdev (min–max) across interleaved round-robin runs on Linux x64 (Ubuntu 24.04 VM): 9 runs for <code>structs</code>, 5 for others (<code>rustc -O</code> / <code>gcc -O3</code> baselines). Not a claim of universal superiority over Rust or C.",
    "bench.tableTitle": "Detailed Results (Linux x64 · v1.3.3)",
    "th.bench": "Benchmark",
    "th.vsRust": "vs Rust",
    "th.vsC": "vs C",
    "th.compile": "Compile",
    "th.size": "Unstripped / Stripped",
    "bench.note": "For complete logs, objdump -d excerpts, and historical numbers, see",
    "bench.noteEnd": ".",
  },
};

// ==================== Docs HTML (JA & EN) ====================
const STD_MODULES = [
  ["std:fs", "ファイル読み書き・ディレクトリ・stat"],
  ["std:path", "OS 差異吸収パス操作"],
  ["std:io", "stdin / stdout / stderr"],
  ["std:os", "環境変数・プラットフォーム・PID"],
  ["std:process", "args・exit・spawnSync"],
  ["std:time", "時刻・モノトニック計測・sleep"],
  ["std:json", "JSON パース・シリアライズ"],
  ["std:encoding", "UTF-8 TextEncoder / TextDecoder"],
  ["std:bytes", "バイナリ変換（toU8 / hex 等）"],
  ["std:crypto", "SHA-256 / HMAC / CSPRNG"],
  ["std:regex", "正規表現"],
  ["std:channel", "タスク間メッセージチャネル"],
  ["std:sync", "Mutex / RwLock / atomic / Once"],
  ["std:ui", "Signal / UiNode / computeLayout / JSX"],
  ["std:dom", "ブラウザ DOM バインディング（wasm32）"],
  ["std:wasm", "燃料制限付き Wasm ホスト（WasmInstance）"],
  ["std:net", "POSIX / Win32 TCP ソケット"],
  ["std:http", "HTTP/1.1 サーバー・HttpRouter・クライアント"],
  ["std:sqlite", "SQLite3 バインディング"],
  ["std:c", "所有権付き C 文字列（toCString 等）"],
  ["std:test", "ユニットテストアサーション"],
];

function renderSearchableApi(groupId, rows, isJa) {
  const placeholder = isJa ? "関数・クラス・定数・カテゴリで絞り込み…" : "Filter by symbol, category, or description…";
  const tbody = rows.map(([cat, sym, ja, en]) => `
    <tr data-api-row="${esc((cat + " " + sym + " " + ja + " " + en).toLowerCase())}">
      <td><span class="badge badge-secondary">${esc(cat)}</span></td>
      <td><code>${esc(sym)}</code></td>
      <td>${esc(isJa ? ja : en)}</td>
    </tr>
  `).join("");
  return `
    <div class="api-section-block" data-api-group="${esc(groupId)}">
      <h3>${isJa ? "エクスポート API 一覧" : "Exported API Reference"} <span class="badge" data-api-count="${esc(groupId)}">${rows.length} entries</span></h3>
      <div class="api-filter-bar">
        <div class="search-wrap">
          <input class="input api-filter" type="search" data-api-target="${esc(groupId)}" placeholder="${placeholder}" autocomplete="off" />
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${isJa ? "分類" : "Category"}</th><th>Symbol</th><th>${isJa ? "概要・用途" : "Description"}</th></tr></thead>
          <tbody>${tbody}</tbody>
        </table>
      </div>
    </div>
  `;
}

function buildDocsSections(lang) {
  const isJa = lang === "ja";
  const stdCards = STD_MODULES.map(([m, d]) => `<div class="std-card"><code>${m}</code><p>${d}</p></div>`).join("");
  return {
    quickstart: isJa ? `
      <h2>クイックスタート</h2>
      <p><a class="inline-link" href="https://github.com/ErisScript/erisscript/releases/tag/v1.3.3" target="_blank" rel="noreferrer">GitHub Releases (v1.3.3)</a> から各 OS 向け All-in-One パッケージを取得できます（既存環境は <code>eris update @latest</code> で更新）。</p>
      <ul>
        <li><strong>Windows (x64)</strong>: <code>erisscript-windows-x64-setup.exe</code> を実行（管理者権限不要・ユーザー PATH 自動設定）</li>
        <li><strong>Linux (x64) / macOS (arm64, x64)</strong>: アーカイブを展開して <code>./install.sh</code> を実行</li>
        <li><strong>Android (Termux)</strong>: <code>arm64</code> / <code>x64</code> / <code>x86</code> 向けランタイム＋<code>std</code> バンドル</li>
      </ul>
      <h3>エディタ拡張（公式）</h3>
      <p><a class="inline-link" href="https://github.com/ErisScript/eris-editors" target="_blank" rel="noreferrer">ErisScript/eris-editors</a> にて <strong>VS Code</strong>・<strong>Open VSX</strong>（Cursor / Windsurf / VSCodium）・<strong>Zed</strong>・<strong>Neovim</strong> 向け拡張機能を提供しています（ErisScript コンパイル済み Wasm コアと <code>eris lsp</code> を使用）。</p>
      <h3>最初のプログラム</h3>
      <pre><code>// hello.ers
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
console.log(greet("ErisScript"));</code></pre>
      <pre><code>eris check hello.ers
eris build hello.ers --release -o hello
./hello
# または 1 コマンドで実行:
eris run hello.ers --release</code></pre>
    ` : `
      <h2>Quickstart</h2>
      <p>Download All-in-One packages from <a class="inline-link" href="https://github.com/ErisScript/erisscript/releases/tag/v1.3.3" target="_blank" rel="noreferrer">GitHub Releases (v1.3.3)</a>. Upgrade existing installs anytime with <code>eris update @latest</code>.</p>
      <ul>
        <li><strong>Windows (x64)</strong>: Run <code>erisscript-windows-x64-setup.exe</code> (no admin required, updates user PATH)</li>
        <li><strong>Linux (x64) / macOS (arm64, x64)</strong>: Extract the archive and run <code>./install.sh</code></li>
        <li><strong>Android (Termux)</strong>: Runtime + <code>std</code> bundles for <code>arm64</code> / <code>x64</code> / <code>x86</code></li>
      </ul>
      <h3>Official Editor Extensions</h3>
      <p><a class="inline-link" href="https://github.com/ErisScript/eris-editors" target="_blank" rel="noreferrer">ErisScript/eris-editors</a> provides official extensions for <strong>VS Code</strong>, <strong>Open VSX</strong> (Cursor / Windsurf / VSCodium), <strong>Zed</strong>, and <strong>Neovim</strong>, powered by the ErisScript Wasm core and <code>eris lsp</code>.</p>
      <h3>Hello World</h3>
      <pre><code>// hello.ers
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}
console.log(greet("ErisScript"));</code></pre>
      <pre><code>eris check hello.ers
eris build hello.ers --release -o hello
./hello
# or compile &amp; run in one step:
eris run hello.ers --release</code></pre>
    `,
    cli: `
      <h2>${isJa ? "CLI サブコマンド & フラグ" : "CLI Commands & Flags"}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Command</th><th>${isJa ? "説明" : "Description"}</th></tr></thead>
          <tbody>
            <tr><td><code>eris check [&lt;file.ers&gt;]</code></td><td>${isJa ? "モジュール解決と静的型チェックのみ実行" : "Type-check and resolve modules only"}</td></tr>
            <tr><td><code>eris build [&lt;file.ers&gt;] [-o &lt;out&gt;]</code></td><td>${isJa ? "ネイティブバイナリ / Wasm32 へコンパイル（省略時は eris.toml を参照）" : "Compile to native binary or Wasm32 (uses eris.toml if omitted)"}</td></tr>
            <tr><td><code>eris run [&lt;file.ers&gt;] [args...]</code></td><td>${isJa ? "一時ビルドしてそのまま実行・終了後削除" : "Compile to temp binary, run with args, and clean up"}</td></tr>
            <tr><td><code>eris test [&lt;file-or-dir&gt;] [--filter &lt;substr&gt;]</code></td><td>${isJa ? "テストファイルを自動検出して並列・絞り込み実行（v1.3.3 追加）" : "Discover and run test files with optional substring filtering (new in v1.3.3)"}</td></tr>
            <tr><td><code>eris fmt [--write|-w] [--check]</code></td><td>${isJa ? "JSX・テンプレート対応コードフォーマッタ" : "Code formatter supporting JSX and templates"}</td></tr>
            <tr><td><code>eris lsp</code></td><td>${isJa ? "LSP 3.17 言語サーバー（stdio・依存の include_dirs 解決対応）" : "LSP 3.17 language server over stdio (supports transitive include_dirs)"}</td></tr>
            <tr><td><code>eris search [query]</code></td><td>${isJa ? "公式レジストリ（ErisScript/eris-registry）を検索" : "Search ErisScript/eris-registry"}</td></tr>
            <tr><td><code>eris install [-r [eris.toml] | &lt;pkg&gt;[@ver]]</code></td><td>${isJa ? "eris.toml 依存一括取得 / 個別導入（SHA-256 検証付き）" : "Install dependencies from eris.toml or a registry package (SHA-256 verified)"}</td></tr>
            <tr><td><code>eris update [@latest | vX.Y.Z | --check | --dir]</code></td><td>${isJa ? "実行中バイナリからインストール先を自動検出し ErisScript 本体を更新" : "Auto-detect install location from self-exe and update ErisScript"}</td></tr>
            <tr><td><code>eris cache &lt;status|prune|clear&gt;</code></td><td>${isJa ? "ビルドキャッシュ・共有ストアの確認・削除" : "Inspect, prune, or clear build cache &amp; store"}</td></tr>
          </tbody>
        </table>
      </div>
      <h3>${isJa ? "主なフラグ" : "Common Flags"}</h3>
      <pre><code>--debug / --release      # -O0 (overflow checked) / -O3 (wrapping)
-O0 / -O1 / -O2 / -O3    # override optimization level only
--target wasm32          # output WebAssembly module
--cpu native             # LLVM target CPU
--link &lt;lib&gt; -L &lt;dir&gt; -I &lt;dir&gt;
--filter &lt;substr&gt;        # filter tests in eris test
--timings / --no-config  # phase timings / ignore eris.toml [build]
--emit-ir / --dump-mir   # inspect LLVM IR / MIR</code></pre>
    `,
    lang: `
      <h2>${isJa ? "言語仕様・JSX・プロトタイプ拡張" : "Language Features, JSX & Prototypes"}</h2>
      <ul>
        <li>${isJa ? "JavaScript 準拠の構文・ASI・<code>number</code>=<code>float64</code>、<code>int</code>=<code>int64</code>" : "JavaScript syntax &amp; ASI; <code>number</code>=<code>float64</code>, <code>int</code>=<code>int64</code>"}</li>
        <li>${isJa ? "<code>any</code> / <code>unknown</code> / <code>undefined</code> なし。Null 安全な <code>T?</code>・<code>?.</code>・<code>??</code>" : "No <code>any</code>, <code>unknown</code>, or <code>undefined</code>; null-safe <code>T?</code>, <code>?.</code>, <code>??</code>"}</li>
        <li>${isJa ? "<code>struct</code> は C 互換レイアウトの値型（コピー意味論・RC ゼロ）" : "<code>struct</code> provides C-compatible value types (copy semantics, zero RC overhead)"}</li>
        <li>${isJa ? "v1.3.3 追加: <code>export { a, b as c } from \"./mod\"</code> 再エクスポート、クラスフィールド型推論、クロージャフィールド代入・呼び出し" : "New in v1.3.3: <code>export { a, b as c } from \"./mod\"</code> re-exports, class field type inference, and closure field assignment/invocation"}</li>
        <li>${isJa ? "JS プロトタイプ拡張: <code>String.{trimStart, trimEnd, repeat, padStart, padEnd, lastIndexOf}</code>、<code>Array.{isEmpty, reverse, fill, concat}</code>" : "Prototype extensions: <code>String.{trimStart, trimEnd, repeat, padStart, padEnd, lastIndexOf}</code>, <code>Array.{isEmpty, reverse, fill, concat}</code>"}</li>
      </ul>
      <h3>${isJa ? "仮想 DOM なし JSX" : "Zero-VDOM JSX"}</h3>
      <p>${isJa ? "JSX はパーサー段階でチェーンメソッドへ直接展開されます。仮想 DOM の差分計算やヒープ負荷がありません。" : "JSX lowers directly to fluent method chains at parse time — no virtual DOM diffing overhead."}</p>
      <pre><code>// JSX input
&lt;Card padding={16} bg="#162033"&gt;
  &lt;Text text="Hello" fontSize={18} /&gt;
&lt;/Card&gt;

// Lowered directly to:
Card().padding(16).bg("#162033").child(
  Text().text("Hello").fontSize(18)
)</code></pre>
    `,
    toml: `
      <h2>${isJa ? "eris.toml プロジェクト設定" : "eris.toml Configuration"}</h2>
      <p>${isJa ? "コンパイラのほぼ全オプションを <code>[build]</code> セクションで宣言でき、引数なしの <code>eris build</code> / <code>eris run</code> / <code>eris check</code> に対応しています。v1.3.3 から <code>c_sources</code> / <code>c_flags</code> の推移的ビルドにも対応しました。" : "Configure compiler options declaratively under <code>[build]</code> and run fileless <code>eris build</code> / <code>eris run</code> / <code>eris check</code>. v1.3.3 adds transitive <code>c_sources</code> and <code>c_flags</code> compilation."}</p>
      <pre><code>[package]
name = "my-app"
version = "0.1.0"
entry = "src/main.ers"

[build]
out = "dist/my-app"
mode = "release"
opt_level = 3
cpu = "native"
timings = true
# target = "wasm32"
# c_sources = ["native/bridge.c"]
# c_flags = ["-O2", "-I./native"]
# link = ["wgpu_native"]
# link_dirs = ["/path/to/lib"]
# include_dirs = ["/path/to/include"]

[dependencies]
eris-wgpu = "0.3.0"        # from ErisScript/eris-registry
# my_lib = { path = "../my-lib" }
# git_dep = { git = "https://github.com/..." }</code></pre>
    `,
    std: `
      <h2>${isJa ? "標準ライブラリ（std:*）全 API 一覧" : "Standard Library (std:*) API Reference"}</h2>
      <p>${isJa ? "全 21 モジュールを同梱。すべて ErisScript + 最小 C11 ランタイムで実装されています（脱 Rust 完了）。" : "21 built-in modules implemented in ErisScript + minimal C11 runtime (zero Rust)."}</p>
      <div class="std-grid">${stdCards}</div>
      ${renderSearchableApi("std", STD_API_ROWS, isJa)}
    `,
    "eris-wgpu": `
      <h2>eris-wgpu <span class="badge badge-secondary">v0.3.0</span></h2>
      <p>${isJa ? "ErisScript 向け <code>wgpu-native</code> (WebGPU) 2D GPU 描画ライブラリ。事前コンパイル済みブリッジを同梱しており、C コンパイラ不要で利用できます（<a class=\"inline-link\" href=\"https://github.com/ErisScript/eris-wgpu\" target=\"_blank\" rel=\"noreferrer\">GitHub ↗</a>）。" : "Reusable <code>wgpu-native</code> (WebGPU) 2D GPU renderer for ErisScript with precompiled bridge archives — zero C compiler required (<a class=\"inline-link\" href=\"https://github.com/ErisScript/eris-wgpu\" target=\"_blank\" rel=\"noreferrer\">GitHub ↗</a>)."}</p>
      <h3>${isJa ? "インストール" : "Install"}</h3>
      <pre><code>eris install eris-wgpu
WGPU_PKG_DIR="\${ERIS_HOME:-$HOME/.eris}/store/registry/eris-wgpu-0.3.0"
bash "$WGPU_PKG_DIR/scripts/fetch-prebuilt.sh"</code></pre>
      <h3>${isJa ? "最小サンプル" : "Minimal Example"}</h3>
      <pre><code>import { newSurface, wgpuFlush, wgpuShutdown } from "eris-wgpu";

const surf = newSurface(320, 240);
surf.clear(0.06, 0.09, 0.16, 1.0);
surf.drawCircle(160.0, 120.0, 44.0, 0.88, 0.11, 0.28, 1.0, 0.0);
surf.drawText(42.0, 42.0, "Hello eris-wgpu!", 1.4, 0.98, 0.98, 0.99, 1.0);
wgpuFlush();
surf.dispose();
wgpuShutdown();</code></pre>
      ${renderSearchableApi("eris-wgpu", WGPU_API_ROWS, isJa)}
    `,
    "wgpui-kit": `
      <h2>wgpui-kit <span class="badge badge-secondary">v0.1.0</span></h2>
      <p>${isJa ? "<code>eris-wgpu</code> 基盤上のハイブリッド即時/保持型 GPU UI ツールキット。Neutral Zinc shadcn テーマ・30+ コンポーネントを <strong>JSX / チェーンメソッド両対応</strong> で提供します（<a class=\"inline-link\" href=\"https://github.com/ErisScript/wgpui-kit\" target=\"_blank\" rel=\"noreferrer\">GitHub ↗</a>）。" : "Hybrid immediate/retained GPU UI toolkit built on <code>eris-wgpu</code> with Neutral Zinc shadcn themes and 30+ components for both <strong>JSX and chained methods</strong> (<a class=\"inline-link\" href=\"https://github.com/ErisScript/wgpui-kit\" target=\"_blank\" rel=\"noreferrer\">GitHub ↗</a>)."}</p>
      <div class="screenshot-frame" style="margin: 16px 0; cursor: default;">
        <img src="assets/wgpui_kit_showcase.png" alt="wgpui-kit component showcase rendered on Vulkan" />
        <div class="screenshot-caption"><span>examples/showcase_app.ers</span><span>1080×700 PNG · 36 draw calls</span></div>
      </div>
      <h3>${isJa ? "インストール" : "Install"}</h3>
      <pre><code># eris.toml
[dependencies]
wgpui-kit = "0.1.0"
eris-wgpu = "0.3.0"</code></pre>
      <h3>${isJa ? "最小サンプル（JSX & PNG キャプチャ）" : "Minimal Example (JSX & PNG Capture)"}</h3>
      <pre><code>${esc(CODE.wgpuiEx)}</code></pre>
      ${renderSearchableApi("wgpui-kit", WGPUI_API_ROWS, isJa)}
    `,
    eriten: `
      <h2>eriten <span class="badge badge-secondary">v0.2.1</span></h2>
      <p>${isJa ? "<code>eris-wgpu</code> 上に構築された純 ErisScript（C コード・<code>unsafe</code> ゼロ）の Ebiten v2 互換 2D ゲームエンジン（<a class=\"inline-link\" href=\"https://github.com/ErisScript/eriten\" target=\"_blank\" rel=\"noreferrer\">GitHub ↗</a>）。" : "Pure ErisScript (zero C, zero <code>unsafe</code>) Ebiten v2-compatible 2D game engine powered by <code>eris-wgpu</code> (<a class=\"inline-link\" href=\"https://github.com/ErisScript/eriten\" target=\"_blank\" rel=\"noreferrer\">GitHub ↗</a>)."}</p>
      <h3>${isJa ? "インストール" : "Install"}</h3>
      <pre><code>eris install eriten
WGPU_PKG_DIR="\${ERIS_HOME:-$HOME/.eris}/store/registry/eris-wgpu-0.3.0"
bash "$WGPU_PKG_DIR/scripts/fetch-prebuilt.sh"</code></pre>
      <h3>${isJa ? "最小サンプル" : "Minimal Example"}</h3>
      <pre><code>import { Game, Image, rgb, runGameHeadless, shutdownGraphics } from "eriten";

class MyGame implements Game {
  update(): bool { return true; }
  draw(screen: Image): void { screen.fill(rgb(15, 23, 42)); }
  layout(w: int, h: int): [int, int] { return [320, 240]; }
}
const out = runGameHeadless(new MyGame(), 10);
out.savePNG("game.png");
out.dispose();
shutdownGraphics();</code></pre>
      ${renderSearchableApi("eriten", ERITEN_API_ROWS, isJa)}
    `,
    interop: `
      <h2>${isJa ? "C 相互運用・wgpu-native・WebAssembly" : "C Interop, wgpu-native & WebAssembly"}</h2>
      <h3>${isJa ? "C ヘッダの直接 import" : "Direct C Header Import"}</h3>
      <pre><code>import { strlen, strcmp } from "c:string.h";
import { wgpuGetVersion } from "c:webgpu/wgpu.h";

unsafe {
  console.log(strlen("hello, libc")); // 11
  console.log(strcmp("a", "b") &lt; 0);  // true
}</code></pre>
      <div class="callout">
        ${isJa
          ? "C 関数呼び出し・生ポインタ操作はすべて <code>unsafe {}</code> ブロック内でのみ許可されます。<code>c:webgpu/wgpu.h</code> のような大規模 C API もそのまま読み込めます。"
          : "All C function calls and raw pointer operations are strictly scoped to <code>unsafe {}</code> blocks. Large C headers like <code>c:webgpu/wgpu.h</code> work out of the box."}
      </div>
      <h3>${isJa ? "WebAssembly 出力 & エディタ拡張" : "WebAssembly Target & Editor Extensions"}</h3>
      <pre><code>eris build app.ers --target wasm32 --release -o app.wasm</code></pre>
    `,
    publish: `
      <h2>${isJa ? "公式レジストリへのパッケージ公開" : "Publishing to Eris Registry"}</h2>
      <p>${isJa ? "パッケージ本体は各作者の GitHub リポジトリ（Release tarball）で管理し、インデックスのみ <a class=\"inline-link\" href=\"https://github.com/ErisScript/eris-registry\" target=\"_blank\" rel=\"noreferrer\">ErisScript/eris-registry</a> へ PR 送信します。" : "Host your package source in your own GitHub Releases and submit metadata via Pull Request to <a class=\"inline-link\" href=\"https://github.com/ErisScript/eris-registry\" target=\"_blank\" rel=\"noreferrer\">ErisScript/eris-registry</a>."}</p>
      <pre><code>// packages/&lt;first-char&gt;/&lt;name&gt;.json
{
  "name": "my_pkg",
  "description": "Fast utility library for ErisScript",
  "repository": "https://github.com/your-name/my_pkg",
  "license": "MIT",
  "authors": ["Your Name"],
  "keywords": ["utility"],
  "latest": "1.0.0",
  "versions": {
    "1.0.0": {
      "tag": "v1.0.0",
      "tarball": "https://github.com/your-name/my_pkg/archive/refs/tags/v1.0.0.tar.gz",
      "sha256": "&lt;64-char lowercase hex&gt;",
      "eris": "&gt;=1.3.3"
    }
  }
}</code></pre>
      <p>${isJa ? "GitHub Actions がスキーマ・重複・既存バージョンの不変性・SHA-256・<code>eris.toml</code> の存在を自動検証します。" : "GitHub Actions automatically validates schema, duplicates, immutability, SHA-256 checksums, and <code>eris.toml</code> presence."}</p>
    `,
  };
}

// ==================== State ====================
let currentLang = localStorage.getItem("eris_lang") || "ja";
let currentDoc = "quickstart";
let registryItems = [];

// ==================== Theme SVG Icons ====================
const ICON_SUN = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
const ICON_MOON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

// ==================== Helpers ====================
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

// ==================== Code Fill ====================
function initCodeBlocks() {
  document.getElementById("hero-code-hello").textContent = CODE.heroHello;
  document.getElementById("hero-code-cli").textContent = CODE.heroCli;
  document.getElementById("hero-code-wasm").textContent = CODE.heroWasm;
  document.getElementById("hero-copy-btn").dataset.copy = CODE.heroHello;

  document.getElementById("home-code-jsx").textContent = CODE.jsxShort;
  document.getElementById("home-code-chain").textContent = CODE.chainShort;
  document.getElementById("ex-code-jsx").textContent = CODE.jsxShort;
  document.getElementById("ex-code-chain").textContent = CODE.chainShort;
  document.getElementById("ex-code-build").textContent = CODE.wgpuBuild;
  document.getElementById("ex-code-http").textContent = CODE.httpEx;
  document.getElementById("ex-code-sync").textContent = CODE.syncEx;
  document.getElementById("ex-code-wasm").textContent = CODE.wasmEx;
  const wgpuiEl = document.getElementById("ex-code-wgpui");
  if (wgpuiEl) wgpuiEl.textContent = CODE.wgpuiEx;
}

// ==================== Benchmarks Rendering ====================
function badgeClassForTone(tone) {
  if (tone === "success") return "badge-success";
  if (tone === "warning") return "badge-warning";
  if (tone === "info") return "badge-info";
  return "badge-muted";
}

function renderBenchBars(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = BENCH_DATA.map((b) => {
    const maxVal = Math.max(b.eris, b.rust, b.c);
    const pct = (v) => Math.max(2, (v / maxVal) * 100).toFixed(1);
    const badgeText = currentLang === "ja" ? b.noteJa : b.noteEn;
    return `
      <div class="bench-row">
        <div class="bench-row-head">
          <span class="bench-name">${esc(b.name)}</span>
          <span class="badge ${badgeClassForTone(b.tone)}">${esc(badgeText)}</span>
        </div>
        <div class="bar-group">
          <div class="bar-line">
            <span class="bar-lang">ErisScript</span>
            <div class="bar-track"><div class="bar-fill eris" style="width:${pct(b.eris)}%"></div></div>
            <span class="bar-time"><strong>${b.eris.toFixed(4)}s</strong></span>
          </div>
          <div class="bar-line">
            <span class="bar-lang">Rust -O</span>
            <div class="bar-track"><div class="bar-fill rust" style="width:${pct(b.rust)}%"></div></div>
            <span class="bar-time">${b.rust.toFixed(4)}s</span>
          </div>
          <div class="bar-line">
            <span class="bar-lang">C gcc -O3</span>
            <div class="bar-track"><div class="bar-fill c" style="width:${pct(b.c)}%"></div></div>
            <span class="bar-time">${b.c.toFixed(4)}s</span>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderBenchTable() {
  const tbody = document.getElementById("bench-tbody");
  if (!tbody) return;
  const ratioCls = (tone) => {
    if (tone === "success") return "ratio-ok";
    if (tone === "info") return "ratio-info";
    if (tone === "warning") return "ratio-warn";
    return "ratio-tie";
  };
  tbody.innerHTML = BENCH_DATA.map((b) => `
    <tr>
      <td><code>${esc(b.name)}</code></td>
      <td class="num"><strong>${b.eris.toFixed(4)}s</strong> ± ${b.sd.toFixed(4)} (${b.min.toFixed(4)}–${b.max.toFixed(4)})</td>
      <td class="num">${b.rust.toFixed(4)}s</td>
      <td class="num">${b.c.toFixed(4)}s</td>
      <td class="num ${ratioCls(b.tone)}">${esc(b.vsRust)}</td>
      <td class="num">${esc(b.vsC)}</td>
      <td class="num">${esc(b.ct)}</td>
      <td class="num">${esc(b.size)}</td>
    </tr>
  `).join("");
}

function renderAuditNotes() {
  const el = document.getElementById("bench-audit-notes");
  if (!el) return;
  const cards = currentLang === "ja" ? [
    ["structs — TBAA 最適化で 4.36× 高速化（v1.3.3）", "<code>selfhost/codegen.ers</code> の <code>OP.PlaceLoad</code> / <code>OP.PlaceStore</code> で配列要素バッファへ <code>!tbaa !3</code>（<code>eris_arr_elem</code>）メタデータを付与。LLVM が配列ヘッダ <code>data</code> ポインタ（<code>0x50(%rbx)</code>）を 50M 回ループ外へ巻き上げ可能になり、<code>0.8038s → 0.1845s</code>（Rust 比 <strong>1.73× 高速</strong>・<code>gcc -O3</code> と同等）へ大幅改善しました。"],
    ["fib(40) — 漸化式変換（呼び出し 29× 高速ではない）", "CLI 実行時引数（<code>args[0]</code>）で検証し定数畳み込みではないことを確認済み。1 段自己再帰インライン化＋LLVM CSE により <code>fib(n-2) + 2*fib(n-3) + fib(n-4)</code> へ変換され、呼び出し回数自体が <code>O(1.618^n) → O(1.466^n)</code> へ削減されています。"],
    ["intloop — urem 高速経路 vs srem", "<code>--release</code> では <code>(lhs | rhs) &gt;= 0</code> 時に符号なし <code>urem</code>（<code>mul</code> 4 命令）へ分岐します（負値は <code>srem</code>）。Rust <code>0.6199s</code> / C <code>0.6425s</code> に対して <code>0.5564s</code>（<strong>1.11×</strong> / <strong>1.15×</strong>）。"],
    ["sieve — Rust / C と誤差範囲で同等", "ErisScript <code>0.5292 ± 0.0471s</code> vs Rust <code>0.5479 ± 0.0303s</code> vs C <code>0.5491 ± 0.0401s</code>（比率 <code>1.04×</code>）。分布が重なっており誤差範囲内です。"],
    ["strings — 遅延分割ビューの設計差", "<code>split(&quot;e&quot;)</code> が <code>FLAG_LAZY_SPLIT</code> による遅延ビューを使うため、全要素を即時確保する Rust <code>0.8915s</code> / C <code>0.6257s</code> とは戦略が異なります（最終出力は完全一致）。"],
    ["hello — 起動遅延と正確なサイズ", "2〜3 ms の起動コストのみのため計算比較から分離。v1.3.3 実測は <code>strip</code> 後 <code>100,496 B (98.1 KB)</code>、非 strip <code>113,912 B (111.2 KB)</code> です。"],
  ] : [
    ["structs — 4.36× speedup via TBAA (v1.3.3)", "Attached <code>!tbaa !3</code> (<code>eris_arr_elem</code>) metadata to <code>OP.PlaceLoad</code>/<code>OP.PlaceStore</code> array element accesses in <code>selfhost/codegen.ers</code>. LLVM now hoists the <code>data</code> pointer (<code>0x50(%rbx)</code>) out of the 50M loop and promotes/vectorizes all 30 doubles: <code>0.8038s → 0.1845s</code> (<strong>1.73× faster than Rust</strong>, matching <code>gcc -O3</code>)."],
    ["fib(40) — Recurrence transform (NOT 29× raw calls)", "Verified via runtime CLI arg (<code>args[0]</code>) and <code>objdump -d</code>. 1-level pure self-recursion inlining + LLVM CSE rewrites the recurrence to <code>fib(n-2) + 2*fib(n-3) + fib(n-4)</code>, cutting call count from <code>O(1.618^n)</code> to <code>O(1.466^n)</code>."],
    ["intloop — urem fast path vs srem", "<code>--release</code> branches to unsigned <code>urem</code> (4-op <code>mul</code> chain) when operands are non-negative, achieving <code>0.5564s</code> vs Rust <code>0.6199s</code> (<strong>1.11×</strong>) and C <code>0.6425s</code> (<strong>1.15×</strong>)."],
    ["sieve — Statistically tied with Rust &amp; C", "ErisScript <code>0.5292 ± 0.0471s</code> vs Rust <code>0.5479 ± 0.0303s</code> vs C <code>0.5491 ± 0.0401s</code> (<code>1.04×</code>, within noise)."],
    ["strings — Lazy split view strategy", "ErisScript's <code>split(&quot;e&quot;)</code> uses a lazy view (<code>FLAG_LAZY_SPLIT</code>), unlike eager allocation in Rust (<code>0.8915s</code>) and C (<code>0.6257s</code>). Final outputs match identically."],
    ["hello — Startup latency &amp; exact size", "Separated from compute benchmarks. Current v1.3.3 size is <code>100,496 B (98.1 KB)</code> stripped / <code>113,912 B (111.2 KB)</code> unstripped."],
  ];
  el.innerHTML = cards.map(([h, p]) => `<article class="audit-card"><h3>${h}</h3><p>${p}</p></article>`).join("");
}

// ==================== Docs Rendering ====================
function renderDocs() {
  const sections = buildDocsSections(currentLang);
  const content = document.getElementById("docs-content");
  content.innerHTML = Object.entries(sections).map(([id, html]) =>
    `<section class="doc-section ${id === currentDoc ? "active" : ""}" data-doc-panel="${id}">${html}</section>`
  ).join("");
  document.querySelectorAll(".docs-nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.doc === currentDoc);
  });
}

// ==================== Registry Search & Modal ====================
function scoreMatch(pkg, q) {
  if (!q) return 1;
  const hayName = (pkg.name || "").toLowerCase();
  const hayDesc = (pkg.description || "").toLowerCase();
  const hayKw = (pkg.keywords || []).join(" ").toLowerCase();
  let score = 0;
  for (const term of q.split(/\s+/).filter(Boolean)) {
    if (hayName === term) score += 100;
    else if (hayName.startsWith(term)) score += 60;
    else if (hayName.includes(term)) score += 40;
    else if (hayKw.includes(term)) score += 25;
    else if (hayDesc.includes(term)) score += 15;
    else {
      let ti = 0;
      for (let i = 0; i < hayName.length && ti < term.length; i++) {
        if (hayName[i] === term[ti]) ti++;
      }
      if (ti === term.length) score += 5;
      else return 0;
    }
  }
  return score;
}

const modal = document.getElementById("detail-modal");
function openPkgModal(pkg) {
  document.getElementById("m-name").textContent = pkg.name;
  document.getElementById("m-latest").textContent = `v${pkg.latest}`;
  document.getElementById("m-desc").textContent = pkg.description || "";
  const cmd = `eris install ${pkg.name}`;
  document.getElementById("m-cmd").textContent = cmd;
  document.getElementById("m-meta").innerHTML =
    `License: <strong>${esc(pkg.license || "-")}</strong> · ` +
    `Authors: ${esc((pkg.authors || []).join(", ") || "-")} · ` +
    `<a class="inline-link" href="${esc(pkg.repository || ORG_URL)}" target="_blank" rel="noreferrer">GitHub Repository</a>`;
  document.getElementById("m-keywords").innerHTML = (pkg.keywords || [])
    .map((k) => `<span class="tag">${esc(k)}</span>`).join("");
  const vers = Object.entries(pkg.versions || {}).sort((a, b) => b[0].localeCompare(a[0]));
  document.getElementById("m-versions").innerHTML = vers.length
    ? vers.map(([v, info]) => `<div class="ver-row"><code>${esc(v)}</code><span>${esc(info.tag || "")} · eris ${esc(info.eris || "")}</span></div>`).join("")
    : `<div class="ver-row"><code>${esc(pkg.latest)}</code><span>latest</span></div>`;
  const mCopy = document.getElementById("m-copy");
  mCopy.textContent = "Copy";
  mCopy.onclick = async () => {
    try { await navigator.clipboard.writeText(cmd); mCopy.textContent = "Copied"; } catch {}
  };
  modal.showModal();
}

function renderRegistry(q = "") {
  const resultsEl = document.getElementById("reg-results");
  const emptyEl = document.getElementById("reg-empty");
  const countEl = document.getElementById("reg-count");
  const query = q.trim().toLowerCase();
  const filtered = registryItems
    .map((pkg) => ({ pkg, score: scoreMatch(pkg, query) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.pkg.name.localeCompare(b.pkg.name))
    .map((x) => x.pkg);

  countEl.textContent = `${filtered.length} package${filtered.length === 1 ? "" : "s"}`;
  if (filtered.length === 0) {
    resultsEl.innerHTML = "";
    emptyEl.hidden = false;
    return;
  }
  emptyEl.hidden = true;
  resultsEl.innerHTML = "";
  for (const pkg of filtered) {
    const card = document.createElement("article");
    card.className = "pkg-card";
    card.innerHTML = `
      <div class="pkg-card-top">
        <span class="pkg-title">${esc(pkg.name)}</span>
        <span class="badge badge-secondary">v${esc(pkg.latest)}</span>
      </div>
      <p class="pkg-desc">${esc(pkg.description)}</p>
      <div class="tag-row">${(pkg.keywords || []).slice(0, 4).map((k) => `<span class="tag">${esc(k)}</span>`).join("")}</div>
      <div class="pkg-foot"><span>${esc(pkg.license || "")}</span><code>eris install ${esc(pkg.name)}</code></div>
    `;
    card.addEventListener("click", () => openPkgModal(pkg));
    resultsEl.appendChild(card);
  }
}

async function loadRegistry() {
  const badge = document.getElementById("reg-source");
  try {
    const localRes = await fetch("data/search.json");
    if (localRes.ok) {
      const localData = await localRes.json();
      registryItems = localData.items || [];
      badge.textContent = `snapshot · ${registryItems.length} pkg`;
      renderRegistry(document.getElementById("reg-search").value);
    }
  } catch {}

  try {
    const res = await fetch(REGISTRY_RAW_SEARCH, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      registryItems = data.items || [];
      badge.textContent = "live · eris-registry";
      renderRegistry(document.getElementById("reg-search").value);
      return;
    }
  } catch {}

  try {
    const res2 = await fetch(REGISTRY_RAW_INDEX, { cache: "no-store" });
    if (res2.ok) {
      const data2 = await res2.json();
      registryItems = data2.packages || [];
      badge.textContent = "live · index.json";
      renderRegistry(document.getElementById("reg-search").value);
      return;
    }
  } catch {}

  if (!badge.textContent.startsWith("snapshot")) {
    badge.textContent = "offline snapshot";
    renderRegistry("");
  }
}

// ==================== i18n & Theme ====================
function applyLang(lang) {
  currentLang = lang === "en" ? "en" : "ja";
  localStorage.setItem("eris_lang", currentLang);
  document.documentElement.lang = currentLang;
  document.getElementById("lang-toggle").textContent = currentLang === "ja" ? "EN" : "日本語";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = I18N[currentLang][key];
    if (val !== undefined) el.innerHTML = val;
  });
  document.getElementById("reg-search").placeholder = t("reg.searchPlaceholder");
  renderDocs();
  renderBenchBars("home-bench-bars");
  renderBenchBars("full-bench-bars");
  renderAuditNotes();
}

function applyTheme(theme) {
  const mode = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = mode;
  localStorage.setItem("eris_theme", mode);
  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn.innerHTML = mode === "dark" ? ICON_SUN : ICON_MOON;
  toggleBtn.setAttribute("aria-label", mode === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

// ==================== SPA Routing ====================
const VALID_ROUTES = new Set(["home", "docs", "registry", "examples", "benchmarks"]);

function navigateFromHash() {
  const raw = (location.hash || "#home").replace(/^#\/?/, "");
  const [routeRaw, sub] = raw.split("/");
  const route = VALID_ROUTES.has(routeRaw) ? routeRaw : "home";
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${route}`));
  document.querySelectorAll("[data-route]").forEach((a) => {
    if (a.classList.contains("nav-link")) {
      a.classList.toggle("active", a.dataset.route === route);
    }
  });
  if (route === "docs" && sub) {
    currentDoc = sub;
    renderDocs();
  }
  document.getElementById("mobile-nav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "instant" });
}

// ==================== Wiring ====================
initCodeBlocks();
renderBenchTable();
applyTheme(localStorage.getItem("eris_theme") || "light");
applyLang(currentLang);
navigateFromHash();
loadRegistry();

window.addEventListener("hashchange", navigateFromHash);

document.getElementById("lang-toggle").addEventListener("click", () => {
  applyLang(currentLang === "ja" ? "en" : "ja");
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("mobile-nav").classList.toggle("open");
});

document.querySelectorAll(".docs-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentDoc = btn.dataset.doc;
    history.replaceState(null, "", `#docs/${currentDoc}`);
    renderDocs();
  });
});

document.querySelectorAll("[data-code-tab]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const grp = btn.dataset.codeGroup;
    const tab = btn.dataset.codeTab;
    document.querySelectorAll(`[data-code-tab][data-code-group="${grp}"]`).forEach((b) => {
      b.classList.toggle("active", b.dataset.codeTab === tab);
    });
    document.querySelectorAll(`[data-code-panel][data-code-group="${grp}"]`).forEach((p) => {
      p.hidden = p.dataset.codePanel !== tab;
      if (!p.hidden && grp === "hero") {
        document.getElementById("hero-copy-btn").dataset.copy = p.textContent;
      }
    });
  });
});

document.querySelectorAll(".copy-mini").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy || "");
      const old = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => { btn.textContent = old; }, 1200);
    } catch {}
  });
});

document.getElementById("reg-search").addEventListener("input", (e) => renderRegistry(e.target.value));
document.getElementById("docs-content").addEventListener("input", (e) => {
  const input = e.target;
  if (!input || !input.classList || !input.classList.contains("api-filter")) return;
  const groupId = input.dataset.apiTarget;
  const group = document.querySelector(`[data-api-group="${groupId}"]`);
  if (!group) return;
  const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let visible = 0;
  group.querySelectorAll("tr[data-api-row]").forEach((tr) => {
    const hay = tr.dataset.apiRow || "";
    const match = terms.every((term) => hay.includes(term));
    tr.hidden = !match;
    if (match) visible += 1;
  });
  const countBadge = group.querySelector(`[data-api-count="${groupId}"]`);
  if (countBadge) countBadge.textContent = `${visible} entries`;
});
document.getElementById("m-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

const lightbox = document.getElementById("lightbox");
["home-wgpu-frame", "ex-wgpu-frame"].forEach((id) => {
  const frame = document.getElementById(id);
  if (!frame) return;
  const open = () => lightbox.showModal();
  frame.addEventListener("click", open);
  frame.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
});
lightbox.addEventListener("click", () => lightbox.close());
