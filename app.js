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
  x: float64;
  y: float64;
  z: float64;

  lengthSquared(): float64 {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  add(o: Vec3): Vec3 {
    return {
      x: this.x + o.x,
      y: this.y + o.y,
      z: this.z + o.z,
    };
  }
}

const a: Vec3 = { x: 1, y: 2, z: 3 };
const b: Vec3 = { x: 10, y: 20, z: 30 };
console.log(a.add(b).lengthSquared()); // 1750`,
  heroCli: `# After installation
$ eris --version
$ eris check hello.ers          # Type-check only
$ eris build hello.ers --release -o hello
$ ./hello
$ eris run hello.ers --release  # Build and run directly

# Packages & compiler update
$ eris pkg resolve
$ eris update @latest`,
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
    "hero.meta": "v1.3.3 · 静的型付け · LLVM 18 AOT · 完全セルフホスト · Apache-2.0",
    "hero.title": "JavaScript の書き味を捨てずに、ネイティブの性能と予測可能性を手に入れる。",
    "hero.lead": "JavaScript / TypeScript の構文と書き味はそのままに、VM・JIT なしでネイティブバイナリや WebAssembly へ AOT コンパイル。JavaScript（Node / Deno / Bun）より高速に動作します（Node 資産 / npm は使用不可）。",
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
    "feat.1.t": "ネイティブ AOT &amp; Wasm 出力",
    "feat.1.d": "LLVM 18 で直接機械語を生成（VM・JIT・JS エンジンなし）。<code>--target wasm32</code> による WebAssembly 出力にも対応しています。",
    "feat.2.t": "厳密な静的型付け",
    "feat.2.d": "<code>any</code> / <code>unknown</code> / <code>undefined</code> を排除。<code>number</code>=<code>float64</code>、<code>int</code>=<code>int64</code>、<code>null</code> は <code>T?</code> と <code>?.</code> / <code>??</code> で安全に扱います。",
    "feat.3.t": "仮想 DOM なし JSX",
    "feat.3.d": "構文はほぼ JavaScript のまま（ASI 準拠）。JSX は仮想 DOM なしでチェーンメソッドへ直接展開します。",
    "feat.4.t": "値型 struct &amp; 自動メモリ管理",
    "feat.4.d": "<code>struct</code> は C レイアウト互換の値型（インライン格納・コピー意味論）。参照カウント＋適応的循環参照回収でメモリを管理します。",
    "feat.5.t": "C ヘッダ直接 import",
    "feat.5.d": "<code>import { ... } from \"c:header.h\"</code> で C ヘッダを直接読込。生ポインタ操作と C 呼び出しは <code>unsafe {}</code> 内のみに制限されます。",
    "feat.6.t": "並列実行 &amp; 完全セルフホスト",
    "feat.6.d": "<code>async</code> / <code>await</code> を複数コアで実行。コンパイラ自身が ErisScript で書かれており、<code>eris.toml</code>・共有ストア・<code>eris update</code> を標準装備しています。",
    "homeBench.title": "Linux x64 マイクロベンチマーク（v1.3.3）",
    "homeBench.desc": "ErisScript は「あらゆる処理で Rust / C を上回る」ことを主張していません。小さなマイクロベンチマークにおける現時点のコード生成品質とランタイム特性を正直に公開します（rustc -O / gcc -O3 比較、中央値 ± 標準偏差）。",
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
    "bench.subtitle": "ErisScript は「あらゆる処理で Rust / C を上回る」ことを主張していません。小さなマイクロベンチマークにおける現時点のコード生成品質とランタイム特性を正直に公開します（Linux x64 / Ubuntu 24.04 VM、<code>structs</code> 9 回・その他 5 回、中央値 ± 標準偏差）。",
    "bench.tableTitle": "詳細データ（Linux x64 · v1.3.3）",
    "th.bench": "ベンチマーク",
    "th.vsRust": "Rust 比",
    "th.vsC": "C 比",
    "th.compile": "コンパイル",
    "th.size": "非 strip / strip",
    "bench.note": "詳細な計測条件・過去バージョンの変遷・ローカル再現手順は",
    "bench.noteEnd": "を参照してください。",
  },
  en: {
    "nav.home": "Home",
    "nav.docs": "Docs",
    "nav.registry": "Registry",
    "nav.examples": "Examples",
    "nav.benchmarks": "Benchmarks",
    "hero.meta": "v1.3.3 · Statically typed · LLVM 18 AOT · Self-hosted · Apache-2.0",
    "hero.title": "Keep the feel of JavaScript, get native performance and predictability.",
    "hero.lead": "Keep JavaScript / TypeScript syntax and ergonomics while compiling AOT via LLVM 18 to native binaries and WebAssembly with no VM or JIT. Faster than JavaScript (Node, Deno, Bun) — Node.js / npm ecosystem not supported.",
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
    "feat.1.t": "Native AOT &amp; Wasm Output",
    "feat.1.d": "Generates machine code directly via LLVM 18 (no VM, JIT, or JS engine). Also outputs WebAssembly with <code>--target wasm32</code>.",
    "feat.2.t": "Strict Static Typing",
    "feat.2.d": "No <code>any</code>, <code>unknown</code>, or <code>undefined</code>. <code>number</code>=<code>float64</code>, <code>int</code>=<code>int64</code>, and <code>null</code> is handled safely via <code>T?</code>, <code>?.</code>, and <code>??</code>.",
    "feat.3.t": "Zero-VDOM JSX",
    "feat.3.d": "Syntax stays nearly identical to JavaScript (ASI-compliant). JSX lowers directly to chained methods without a virtual DOM.",
    "feat.4.t": "Value Structs &amp; Automatic Memory",
    "feat.4.d": "<code>struct</code> is a C-layout-compatible value type (inline storage, copy semantics). Memory is managed via RC plus adaptive cycle collection.",
    "feat.5.t": "Direct C Header Import",
    "feat.5.d": "Directly <code>import</code> C headers via <code>c:header.h</code>. Raw pointer operations and C calls are allowed only inside <code>unsafe {}</code>.",
    "feat.6.t": "Multicore Async &amp; Self-hosted",
    "feat.6.d": "<code>async</code> / <code>await</code> runs across multiple cores. The compiler is written in ErisScript itself with <code>eris.toml</code>, a shared store, and <code>eris update</code>.",
    "homeBench.title": "Linux x64 Microbenchmarks (v1.3.3)",
    "homeBench.desc": "ErisScript does not claim to beat Rust / C on every workload. Here we honestly publish current code generation quality and runtime characteristics on small microbenchmarks (vs rustc -O / gcc -O3, median ± sd).",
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
    "bench.subtitle": "ErisScript does not claim to beat Rust / C on every workload. Here we honestly publish current code generation quality and runtime characteristics on small microbenchmarks (Linux x64 / Ubuntu 24.04 VM, 9 runs for <code>structs</code>, 5 for others, median ± sd).",
    "bench.tableTitle": "Detailed Results (Linux x64 · v1.3.3)",
    "th.bench": "Benchmark",
    "th.vsRust": "vs Rust",
    "th.vsC": "vs C",
    "th.compile": "Compile",
    "th.size": "Unstripped / Stripped",
    "bench.note": "For detailed conditions, past version summaries, and local reproduction steps, see",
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
      <p>JavaScript / TypeScript の構文と書き味を捨てずに、VM や JIT のオーバーヘッドなしでネイティブバイナリや WebAssembly を得るための言語です。JavaScript（Node / Deno / Bun）より高速に動作します（Node 資産 / npm は使用不可）。</p>
      <h3>なぜ ErisScript か</h3>
      <ul>
        <li>構文はほぼ JavaScript のまま（セミコロン省略可、ASI 準拠、JSX 対応）</li>
        <li><code>any</code> / <code>unknown</code> / <code>undefined</code> を排除した厳密な静的型付け</li>
        <li>LLVM 18 による AOT コンパイル（VM・JIT・JS エンジンを挟まない）</li>
        <li>C ヘッダを直接 <code>import</code> 可能（生ポインタ操作は <code>unsafe {}</code> 内のみ）</li>
        <li>WebAssembly 出力と <code>.wasm</code> モジュールの直接インポートに対応</li>
        <li>コンパイラ自身が ErisScript で書かれた完全セルフホスト</li>
      </ul>
      <h3>向いている人 / 向いていない人</h3>
      <ul>
        <li><strong>向いている人</strong>: TypeScript の型安全性は欲しいが最終成果物としてネイティブバイナリが必要な人 / C・Rust への移行コストを下げつつ JS の書き味を残したい人 / ゲーム・ツール・CLI・埋め込みで予測可能な性能と小さなバイナリが欲しい人</li>
        <li><strong>向いていない人</strong>: ランタイムの柔軟性を重視する人 / 既存の巨大な JS エコシステム（npm パッケージ）をそのまま使いたい人</li>
      </ul>
      <h3>インストール</h3>
      <p><a class="inline-link" href="https://github.com/ErisScript/erisscript/releases/tag/v1.3.3" target="_blank" rel="noreferrer">GitHub Releases (v1.3.3)</a> から All-in-One パッケージを取得できます。既存環境の更新: <code>eris update @latest</code></p>
      <ul>
        <li><strong>Windows (x64)</strong>: <code>erisscript-windows-x64-setup.exe</code>（管理者権限不要、<code>%LOCALAPPDATA%\\ErisScript</code> にインストール）</li>
        <li><strong>Linux (x64)</strong>: アーカイブを展開して <code>./install.sh</code></li>
        <li><strong>macOS (arm64 / x64)</strong>: アーカイブを展開して <code>./install.sh</code></li>
        <li><strong>Android (Termux)</strong>: arm64 / x64 / x86 向けランタイム＋<code>std</code> バンドルを配布</li>
      </ul>
      <h3>最小の例 &amp; struct の例</h3>
      <pre><code>// 最小の例
function square(value: int): int {
  return value * value;
}
console.log(square(12)); // 144

// struct（C レイアウト互換の値型）
struct Vec3 {
  x: float64;
  y: float64;
  z: float64;

  lengthSquared(): float64 {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  add(o: Vec3): Vec3 {
    return { x: this.x + o.x, y: this.y + o.y, z: this.z + o.z };
  }
}

const a: Vec3 = { x: 1, y: 2, z: 3 };
const b: Vec3 = { x: 10, y: 20, z: 30 };
console.log(a.add(b).lengthSquared()); // 1750</code></pre>
      <pre><code>eris --version
eris check hello.ers          # 型チェックのみ
eris build hello.ers --release -o hello
./hello
eris run hello.ers --release  # ビルドしてそのまま実行</code></pre>
      <h3>エディタサポート</h3>
      <ul>
        <li><strong>VS Code</strong> (<code>editors/vscode/</code>): TextMate シンタックスハイライト + <code>eris lsp</code> クライアント</li>
        <li><strong>Zed</strong> (<code>editors/zed/</code>): 拡張ロジック自体を ErisScript で記述し Wasm にコンパイル</li>
        <li><a class="inline-link" href="https://github.com/ErisScript/eris-editors" target="_blank" rel="noreferrer">ErisScript/eris-editors</a> にて Open VSX / Neovim 向け拡張も提供しています。</li>
      </ul>
    ` : `
      <h2>Quickstart</h2>
      <p>Keep JavaScript / TypeScript syntax and ergonomics while compiling AOT to native binaries and WebAssembly with no VM or JIT overhead. Faster than JavaScript (Node, Deno, Bun) — Node.js / npm ecosystem not supported.</p>
      <h3>Why ErisScript</h3>
      <ul>
        <li>Syntax stays nearly identical to JavaScript (optional semicolons, ASI-compliant, JSX support)</li>
        <li>Strict static typing with <code>any</code>, <code>unknown</code>, and <code>undefined</code> removed</li>
        <li>AOT compilation via LLVM 18 (no VM, JIT, or JS engine in between)</li>
        <li>Direct <code>import</code> of C headers (raw pointer operations only inside <code>unsafe {}</code>)</li>
        <li>WebAssembly output and direct <code>.wasm</code> module imports</li>
        <li>Fully self-hosted compiler written in ErisScript itself</li>
      </ul>
      <h3>Good fit for / Not a fit for</h3>
      <ul>
        <li><strong>Good fit for</strong>: Developers who want TypeScript-style type safety while shipping native binaries / lowering the cost of moving toward C or Rust while keeping JS ergonomics / games, tools, CLI apps, and embedded targets needing predictable performance and small binaries.</li>
        <li><strong>Not a fit for</strong>: Projects relying on dynamic runtime flexibility / wanting to reuse the existing npm ecosystem directly.</li>
      </ul>
      <h3>Installation</h3>
      <p>All-in-One packages are available from <a class="inline-link" href="https://github.com/ErisScript/erisscript/releases/tag/v1.3.3" target="_blank" rel="noreferrer">GitHub Releases (v1.3.3)</a>. Update an existing install with <code>eris update @latest</code>.</p>
      <ul>
        <li><strong>Windows (x64)</strong>: <code>erisscript-windows-x64-setup.exe</code> (no admin required, installs to <code>%LOCALAPPDATA%\\ErisScript</code>)</li>
        <li><strong>Linux (x64)</strong>: Extract the archive and run <code>./install.sh</code></li>
        <li><strong>macOS (arm64 / x64)</strong>: Extract the archive and run <code>./install.sh</code></li>
        <li><strong>Android (Termux)</strong>: Runtime + <code>std</code> bundles for arm64 / x64 / x86</li>
      </ul>
      <h3>Minimal Example &amp; struct Example</h3>
      <pre><code>// Minimal example
function square(value: int): int {
  return value * value;
}
console.log(square(12)); // 144

// struct (C-layout-compatible value type)
struct Vec3 {
  x: float64;
  y: float64;
  z: float64;

  lengthSquared(): float64 {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  add(o: Vec3): Vec3 {
    return { x: this.x + o.x, y: this.y + o.y, z: this.z + o.z };
  }
}

const a: Vec3 = { x: 1, y: 2, z: 3 };
const b: Vec3 = { x: 10, y: 20, z: 30 };
console.log(a.add(b).lengthSquared()); // 1750</code></pre>
      <pre><code>eris --version
eris check hello.ers          # Type-check only
eris build hello.ers --release -o hello
./hello
eris run hello.ers --release  # Build and run directly</code></pre>
      <h3>Editor Support</h3>
      <ul>
        <li><strong>VS Code</strong> (<code>editors/vscode/</code>): TextMate syntax highlighting + <code>eris lsp</code> client</li>
        <li><strong>Zed</strong> (<code>editors/zed/</code>): Extension logic written in ErisScript itself and compiled to Wasm</li>
        <li>Open VSX / Neovim extensions are also maintained in <a class="inline-link" href="https://github.com/ErisScript/eris-editors" target="_blank" rel="noreferrer">ErisScript/eris-editors</a>.</li>
      </ul>
    `,
    cli: `
      <h2>${isJa ? "CLI・ビルドモード・環境変数" : "CLI, Build Modes & Environment Variables"}</h2>
      <h3>${isJa ? "ビルドモード" : "Build Modes"}</h3>
      <p>${isJa ? "<code>eris build</code> は既定で <strong>debug モード</strong>、<code>--release</code> 指定で <strong>release モード</strong> としてコンパイルします。<code>-O0</code>〜<code>-O3</code> は最適化レベルのみを上書きし、整数演算のオーバーフロー挙動は変更しません。<code>--debug</code> と <code>--release</code> が両方指定された場合は最後の指定が有効です。<code>eris run</code> も同じフラグを受け付けます。" : "<code>eris build</code> compiles in <strong>debug mode</strong> by default and <strong>release mode</strong> with <code>--release</code>. <code>-O0</code>–<code>-O3</code> override only the optimization level without changing overflow behavior. If both <code>--debug</code> and <code>--release</code> are passed, the last one wins. <code>eris run</code> accepts the same flags."}</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${isJa ? "項目" : "Item"}</th><th>${isJa ? "debug（既定）" : "debug (default)"}</th><th>release (<code>--release</code>)</th></tr></thead>
          <tbody>
            <tr><td>${isJa ? "整数／シフトのオーバーフロー" : "Integer / shift overflow"}</td><td>${isJa ? "<strong>検出</strong>（実行時にパニック）" : "<strong>Checked</strong> (panics at runtime)"}</td><td>${isJa ? "<strong>ラップ</strong>（2 の補数）" : "<strong>Wraps</strong> (two's complement)"}</td></tr>
            <tr><td>${isJa ? "ゼロ除算" : "Division by zero"}</td><td>${isJa ? "パニック" : "Panics"}</td><td>${isJa ? "パニック（両モード共通）" : "Panics (both modes)"}</td></tr>
            <tr><td><code>int</code> ${isJa ? "最小値 / -1" : "min / -1"}</td><td>${isJa ? "パニック" : "Panics"}</td><td>${isJa ? "ラップ" : "Wraps"}</td></tr>
            <tr><td>${isJa ? "シフト量" : "Shift amount"}</td><td>${isJa ? "検出（ビット幅以上でパニック）" : "Checked (panics if &gt;= bit width)"}</td><td>${isJa ? "ビット幅でマスク" : "Masked to bit width"}</td></tr>
            <tr><td>${isJa ? "LLVM 最適化" : "LLVM optimization"}</td><td><code>-O0</code></td><td><code>default&lt;O3&gt;</code></td></tr>
          </tbody>
        </table>
      </div>
      <h3>${isJa ? "リンク" : "Linking"}</h3>
      <ul>
        <li><strong>Windows</strong>: ${isJa ? "配布パッケージに <code>bin/lld-link.exe</code>・<code>lib/winlibs/eris_win_entry.obj</code>・MinGW-w64 インポートライブラリ（<code>libucrt.a</code> など）を同梱しているため、外部の C ツールチェーンや MSVC なしで単体ビルドできます（見つからない場合は <code>clang</code> へフォールバック）。" : "Bundles <code>bin/lld-link.exe</code>, <code>lib/winlibs/eris_win_entry.obj</code>, and MinGW-w64 import libraries (<code>libucrt.a</code>, etc.) so standalone builds need no external C toolchain or MSVC (falls back to <code>clang</code> if missing)."}</li>
        <li><strong>Linux / macOS</strong>: ${isJa ? "<code>cc</code>（またはツールチェーン内の <code>ld.lld</code>）を使用し、<code>-lm -lpthread -ldl</code> をリンクします。外部 C ライブラリは <code>--link &lt;lib&gt;</code> と必要に応じて <code>-L &lt;dir&gt;</code> で指定します。" : "Uses <code>cc</code> (or toolchain <code>ld.lld</code>) and links <code>-lm -lpthread -ldl</code>. Specify external C libraries with <code>--link &lt;lib&gt;</code> and <code>-L &lt;dir&gt;</code>."}</li>
      </ul>
      <pre><code>eris build examples/sdl_window.ers --release --link SDL2 -o sdl_window</code></pre>
      <h3>${isJa ? "クロスコンパイル" : "Cross-Compilation"}</h3>
      <p>${isJa ? "<code>--target &lt;triple&gt;</code> を指定すると、対象プラットフォームの SDK・C ランタイムが同梱されないためオブジェクトファイルまでを出力します。" : "With <code>--target &lt;triple&gt;</code>, compilation stops at outputting an object file since target SDKs and C runtimes are not bundled."}</p>
      <pre><code>eris build --target x86_64-pc-windows-msvc app.ers -o app.obj   # COFF
eris build --target aarch64-apple-darwin   app.ers -o app.o     # Mach-O
eris build --target aarch64-unknown-linux-gnu app.ers -o app.o  # ELF
eris build --target wasm32 app.ers --release -o app.wasm</code></pre>
      <h3>${isJa ? "CLI サブコマンド" : "CLI Subcommands"}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Command</th><th>${isJa ? "説明" : "Description"}</th></tr></thead>
          <tbody>
            <tr><td><code>eris check [&lt;file.ers&gt;]</code></td><td>${isJa ? "モジュール解決と静的型チェック" : "Module resolution and static type checking"}</td></tr>
            <tr><td><code>eris build [&lt;file.ers&gt;] [-o &lt;out&gt;]</code></td><td>${isJa ? "ネイティブ / Wasm へコンパイル" : "Compile to native binary / Wasm"}</td></tr>
            <tr><td><code>eris run [&lt;file.ers&gt;] [args...]</code></td><td>${isJa ? "ビルドして実行（一時バイナリは自動削除）" : "Build and run (temp binary auto-removed)"}</td></tr>
            <tr><td><code>eris fmt [--write] &lt;files...&gt;</code></td><td>${isJa ? "コード整形" : "Format code"}</td></tr>
            <tr><td><code>eris lsp</code></td><td>${isJa ? "LSP 3.17 サーバー（stdio）" : "LSP 3.17 server (stdio)"}</td></tr>
            <tr><td><code>eris test [&lt;file-or-dir&gt;] [--filter &lt;substr&gt;]</code></td><td>${isJa ? "テストファイルの自動検出と実行" : "Discover and run test files"}</td></tr>
            <tr><td><code>eris search [query]</code></td><td>${isJa ? "公式パッケージレジストリを検索" : "Search the official package registry"}</td></tr>
            <tr><td><code>eris install -r [eris.toml] | &lt;pkg&gt;[@ver]</code></td><td>${isJa ? "依存関係の一括取得 / レジストリから個別インストール" : "Batch-install from eris.toml or install a registry package"}</td></tr>
            <tr><td><code>eris update [@latest | vX.Y.Z]</code></td><td>${isJa ? "コンパイラ本体の更新" : "Update the compiler itself"}</td></tr>
          </tbody>
        </table>
      </div>
      <h3>${isJa ? "主な環境変数" : "Key Environment Variables"}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${isJa ? "変数" : "Variable"}</th><th>${isJa ? "説明" : "Description"}</th></tr></thead>
          <tbody>
            <tr><td><code>ERIS_HOME</code></td><td>${isJa ? "ErisScript ホームディレクトリ（既定 <code>~/.eris</code>）" : "ErisScript home directory (default <code>~/.eris</code>)"}</td></tr>
            <tr><td><code>ERIS_BUILD_CACHE</code></td><td>${isJa ? "ビルドキャッシュの保存先" : "Build cache storage directory"}</td></tr>
            <tr><td><code>ERIS_NO_CACHE=1</code></td><td>${isJa ? "ビルドキャッシュを無効化" : "Disable the build cache"}</td></tr>
            <tr><td><code>ERIS_C_INCLUDE</code></td><td>${isJa ? "<code>c:</code> ヘッダインポート時の追加インクルードパス" : "Extra include path when importing <code>c:</code> headers"}</td></tr>
            <tr><td><code>ERIS_RUNTIME</code></td><td>${isJa ? "リンクするランタイムライブラリを明示指定" : "Explicitly specify the runtime library to link"}</td></tr>
            <tr><td><code>ERIS_TIMINGS=1</code></td><td>${isJa ? "コンパイル各フェーズの時間を表示" : "Print timing for each compilation phase"}</td></tr>
            <tr><td><code>ERIS_VERIFY_IR=1</code></td><td>${isJa ? "LLVM IR 検証を有効化" : "Enable LLVM IR verification"}</td></tr>
            <tr><td><code>ERIS_LANG=ja</code></td><td>${isJa ? "診断メッセージの言語" : "Language for diagnostic messages"}</td></tr>
          </tbody>
        </table>
      </div>
    `,
    lang: `
      <h2>${isJa ? "特徴・言語仕様・JSX" : "Features, Language Spec & JSX"}</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${isJa ? "項目" : "Area"}</th><th>${isJa ? "内容" : "Details"}</th></tr></thead>
          <tbody>
            <tr><td>${isJa ? "構文" : "Syntax"}</td><td>${isJa ? "JavaScript そのまま。型注記は <code>: 型</code>。JSX は仮想 DOM なしでチェーンメソッドへ直接展開" : "JavaScript as-is. Type annotations use <code>: Type</code>. JSX lowers directly to chained methods without a virtual DOM"}</td></tr>
            <tr><td>${isJa ? "型" : "Types"}</td><td>${isJa ? "静的型付け。<code>any</code> / <code>unknown</code> なし。<code>number</code> = <code>float64</code>、<code>int</code> = <code>int64</code>" : "Statically typed. No <code>any</code> / <code>unknown</code>. <code>number</code> = <code>float64</code>, <code>int</code> = <code>int64</code>"}</td></tr>
            <tr><td><code>null</code></td><td>${isJa ? "<code>undefined</code> なし。<code>null</code> は <code>T?</code> 型と <code>?.</code> / <code>??</code> で安全に扱う" : "No <code>undefined</code>. <code>null</code> is handled safely via <code>T?</code> and <code>?.</code> / <code>??</code>"}</td></tr>
            <tr><td>${isJa ? "値型" : "Value types"}</td><td>${isJa ? "<code>struct</code> は C レイアウト互換の値型（インライン格納・コピー意味論）" : "<code>struct</code> is a C-layout-compatible value type (inline storage, copy semantics)"}</td></tr>
            <tr><td>${isJa ? "メモリ" : "Memory"}</td><td>${isJa ? "参照カウント＋適応的循環参照回収" : "Reference counting + adaptive cycle collection"}</td></tr>
            <tr><td>${isJa ? "並列" : "Concurrency"}</td><td>${isJa ? "<code>async</code> / <code>await</code> を複数コアで実行" : "<code>async</code> / <code>await</code> running across multiple cores"}</td></tr>
            <tr><td>${isJa ? "C 互換" : "C interop"}</td><td>${isJa ? "C ヘッダを直接 <code>import</code>。生ポインタと C 呼び出しは <code>unsafe {}</code> 内のみ" : "Direct <code>import</code> of C headers. Raw pointers and C calls allowed only inside <code>unsafe {}</code>"}</td></tr>
            <tr><td>${isJa ? "出力" : "Output"}</td><td>${isJa ? "ネイティブバイナリ / WebAssembly（<code>--target wasm32</code>）" : "Native binary / WebAssembly (<code>--target wasm32</code>)"}</td></tr>
          </tbody>
        </table>
      </div>
      <h3>${isJa ? "C 相互運用の例" : "C Interop Example"}</h3>
      <pre><code>import { strlen, printf } from "c:string.h";
import { printf as cprintf } from "c:stdio.h";

unsafe {
  console.log(strlen("hello, libc")); // 11
  cprintf("n=%d s=%s\\n", 42, "eris");
}</code></pre>
      <h3>${isJa ? "JSX（仮想 DOM なし・チェーンメソッドへ直接展開）" : "JSX (No virtual DOM; lowers directly to chained methods)"}</h3>
      <pre><code>&lt;Window title="ErisScript" width={960} height={600}&gt;
  &lt;Card padding={18} bg="#162033" radius={12}&gt;
    &lt;Text text="Hello" fontSize={22} color="#F8FAFC" /&gt;
    &lt;Button width={196} height={38} text="Build" bg="#F43F5E" /&gt;
  &lt;/Card&gt;
&lt;/Window&gt;</code></pre>
    `,
    toml: `
      <h2>${isJa ? "パッケージと共有ストア（eris.toml）" : "Packages & Shared Store (eris.toml)"}</h2>
      <p>${isJa ? "マシン全体で 1 つの Eris ホーム（<code>$ERIS_HOME</code>、既定 <code>~/.eris</code>）を共有します。" : "A single Eris home (<code>$ERIS_HOME</code>, default <code>~/.eris</code>) is shared across the entire machine."}</p>
      <pre><code>~/.eris/store/&lt;name&gt;/&lt;version&gt;/   # ${isJa ? "依存ソース（name+version ごとに 1 コピー）" : "Dependency source (1 copy per name+version)"}
~/.eris/build-cache/              # ${isJa ? "オブジェクトキャッシュ（ERIS_BUILD_CACHE で変更可）" : "Object cache (configurable via ERIS_BUILD_CACHE)"}</code></pre>
      <h3>${isJa ? "eris.toml の例" : "Example eris.toml"}</h3>
      <pre><code>[package]
name = "app-a"
version = "0.1.0"
eris = "1.0"                   # ${isJa ? "任意（互換性通知用）" : "Optional (for compatibility notices)"}
main = "src/main.ers"          # ${isJa ? "省略時は lib.ers / src/lib.ers / main.ers / src/main.ers を探索" : "Defaults to lib.ers / src/lib.ers / main.ers / src/main.ers"}

[build]
out = "dist/app"
release = true
# target = "wasm32"
# cpu = "native"
# opt_level = 3
# link = ["wgpu_native"]
# link_dirs = ["/path/to/lib"]
# include_dirs = ["/path/to/include"]
# timings = true

[dependencies]
greeter = { version = "0.1.0", path = "../greeter" }
widget  = { version = "1.2.0", git = "https://example.com/widget.git", rev = "v1.2.0" }</code></pre>
      <h3>${isJa ? "動作の要点" : "Key Behavior"}</h3>
      <ul>
        <li>${isJa ? "<code>import { greet } from \"greeter\"</code> は共有ストア内のコピーを参照する（プロジェクトごとに依存ソースを複製しない）" : "<code>import { greet } from \"greeter\"</code> references the copy in the shared store (dependency source is not duplicated per project)"}</li>
        <li>${isJa ? "<code>eris pkg resolve</code> で依存をストアへ取得し、<code>eris.lock</code> を生成する" : "<code>eris pkg resolve</code> fetches dependencies into the store and generates <code>eris.lock</code>"}</li>
        <li>${isJa ? "プロジェクトディレクトリで引数なしの <code>eris build</code> を実行すると、依存を解決してビルドする" : "Running <code>eris build</code> with no arguments inside a project directory resolves dependencies and builds"}</li>
        <li>${isJa ? "<code>eris cache status | prune | clear</code> でキャッシュの確認・整理・削除が可能" : "<code>eris cache status | prune | clear</code> inspects, prunes, or clears the cache"}</li>
        <li>${isJa ? "コールドビルド計測時は <code>ERIS_NO_CACHE=1</code> を使う" : "Use <code>ERIS_NO_CACHE=1</code> when measuring cold builds"}</li>
      </ul>
      <p>${isJa ? "実動デモは <code>examples/pkg-demo/</code> にあります。" : "A working demo is available in <code>examples/pkg-demo/</code>."}</p>
      <h3>${isJa ? "関連コマンド" : "Related Commands"}</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Command</th><th>${isJa ? "説明" : "Description"}</th></tr></thead>
          <tbody>
            <tr><td><code>eris pkg resolve [&lt;dir&gt;]</code></td><td>${isJa ? "依存関係を解決して共有ストアへ取得し <code>eris.lock</code> を生成" : "Resolve dependencies into the shared store and generate <code>eris.lock</code>"}</td></tr>
            <tr><td><code>eris cache status</code></td><td>${isJa ? "キャッシュ状態の確認" : "Check cache status"}</td></tr>
            <tr><td><code>eris cache prune</code></td><td>${isJa ? "古いキャッシュの整理" : "Prune old cache entries"}</td></tr>
            <tr><td><code>eris cache clear</code></td><td>${isJa ? "キャッシュの全削除" : "Delete all cached files"}</td></tr>
            <tr><td><code>eris install -r [eris.toml]</code></td><td>${isJa ? "<code>eris.toml</code> の依存を一括取得" : "Batch-install dependencies from <code>eris.toml</code>"}</td></tr>
            <tr><td><code>eris install &lt;pkg&gt;[@ver]</code></td><td>${isJa ? "レジストリから個別インストール" : "Install an individual package from the registry"}</td></tr>
            <tr><td><code>eris search [query]</code></td><td>${isJa ? "公式レジストリを検索" : "Search the official registry"}</td></tr>
            <tr><td><code>eris update [@latest | vX.Y.Z]</code></td><td>${isJa ? "コンパイラ本体の更新" : "Update the compiler itself"}</td></tr>
          </tbody>
        </table>
      </div>
    `,
    std: `
      <h2>${isJa ? "標準ライブラリ（std:*）全 API 一覧" : "Standard Library (std:*) API Reference"}</h2>
      <p>${isJa ? "全 21 モジュールを同梱。すべて ErisScript + 最小 C11 ランタイムで実装されています。" : "21 built-in modules implemented in ErisScript + minimal C11 runtime."}</p>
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
    ["1. fib — 「関数呼び出しが 20〜30 倍速い」のではない", "定数畳み込みではないことを実行時 CLI 引数で確認済み。純粋な 1 引数・整数自己再帰関数を 1 段インライン化し、LLVM の CSE が重複呼び出しをまとめることで漸化式が <code>fib(n) = fib(n-2) + 2*fib(n-3) + fib(n-4)</code> に変換されます。計算量は <code>O(1.618^n) → O(1.466^n)</code> へ削減されています。これは最適化の結果であり、生の関数呼び出し性能ではありません。"],
    ["2. structs — v1.3.3 で大幅改善", "v1.3.0 時点では Rust 比 <code>0.39×</code>（2.55× 低速）でした。v1.3.3 で配列要素アクセスに TBAA メタデータを付与し、LLVM が非エイリアスを証明できるようになった結果、LICM と SLP ベクトル化が有効になり <strong>4.36× 高速化</strong>（Rust 比 <strong>1.73×</strong>、C と同等）しています。"],
    ["3. intloop — urem vs srem", "ErisScript の <code>--release</code> は非負時に符号なし剰余 <code>urem</code> の高速経路を使います。Rust は符号付き <code>srem</code> を生成するため、命令数に差が出ます（<code>0.5564s</code> vs Rust <code>0.6199s</code> / C <code>0.6425s</code>）。"],
    ["4. strings — 遅延分割ビュー", "ErisScript の <code>s.split(...)</code> は <code>FLAG_LAZY_SPLIT</code> による遅延分割ビューです。Rust の <code>split().collect::&lt;Vec&lt;_&gt;&gt;()</code> のように全スライスを即時構築する実装とはデータ構造戦略が異なります。最終的な出力結果は一致しています。"],
    ["5. sieve — 誤差範囲で同等", "ErisScript <code>0.5292 ± 0.0471s</code> vs Rust <code>0.5479 ± 0.0303s</code> vs C <code>0.5491 ± 0.0401s</code>。分布が重なっており、Rust / C と実質同等です。"],
    ["6. hello — 性能比較ではなく参考値", "実行時間が数 ms の起動遅延のみのため、性能比較ではなくバイナリサイズと起動コストの参考値として扱っています（<code>strip</code> 後 <code>100,496 B / 98.1 KB</code>、非 strip <code>113,912 B</code>）。再現: <code>ERIS_NO_CACHE=1 eris build bench/fib.ers --release -o /tmp/fib &amp;&amp; /tmp/fib 40</code>"],
  ] : [
    ["1. fib — NOT \"20–30× faster function calls\"", "Verified not to be constant folding via runtime CLI argument input. Pure 1-argument integer self-recursion is inlined by 1 level and LLVM CSE merges duplicate calls, rewriting the recurrence to <code>fib(n) = fib(n-2) + 2*fib(n-3) + fib(n-4)</code>. Time complexity drops from <code>O(1.618^n)</code> to <code>O(1.466^n)</code>. This reflects an optimization, not raw call speed."],
    ["2. structs — Major improvement in v1.3.3", "At v1.3.0, this was <code>0.39×</code> vs Rust (2.55× slower). In v1.3.3, attaching TBAA metadata to array element accesses allowed LLVM to prove non-aliasing, enabling LICM and SLP vectorization for a <strong>4.36× speedup</strong> (<strong>1.73×</strong> vs Rust, matching C)."],
    ["3. intloop — urem vs srem", "ErisScript <code>--release</code> takes an unsigned remainder <code>urem</code> fast path for non-negative values. Rust emits signed <code>srem</code>, creating a difference in instruction count (<code>0.5564s</code> vs Rust <code>0.6199s</code> / C <code>0.6425s</code>)."],
    ["4. strings — Lazy split view", "ErisScript's <code>s.split(...)</code> uses a lazy split view via <code>FLAG_LAZY_SPLIT</code>. This differs from eagerly building all slices like Rust's <code>split().collect::&lt;Vec&lt;_&gt;&gt;()</code>. Final output matches identically."],
    ["5. sieve — Tied within noise", "ErisScript <code>0.5292 ± 0.0471s</code> vs Rust <code>0.5479 ± 0.0303s</code> vs C <code>0.5491 ± 0.0401s</code>. Distributions overlap, making it effectively equal to Rust / C."],
    ["6. hello — Reference value, not a comparison", "Only a few ms of startup latency, so treated as a binary size and startup reference (<code>100,496 B / 98.1 KB</code> stripped, <code>113,912 B</code> unstripped). Reproduce: <code>ERIS_NO_CACHE=1 eris build bench/fib.ers --release -o /tmp/fib &amp;&amp; /tmp/fib 40</code>"],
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
  document.title = currentLang === "ja"
    ? "ErisScript — JavaScript の書き味を捨てずに、ネイティブの性能と予測可能性を手に入れる。"
    : "ErisScript — Keep the feel of JavaScript, get native performance and predictability.";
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
