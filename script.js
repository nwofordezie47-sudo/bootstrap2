const topics = {
            grid: {
                explain: `
            <h2 class="explain-title">The Grid System</h2>
            <p class="explain-desc">Bootstrap's grid system is the backbone of its layout. It uses a <strong>12-column</strong> system built with flexbox. Every layout starts with a <code>.container</code>, then a <code>.row</code>, then columns using <code>.col-*</code> classes.</p>
            
            <div class="info-card">
                <div class="info-card-title">🧱 The Three Building Blocks</div>
                <p><strong>1. Container</strong> — wraps everything, centers your content, and adds horizontal padding.<br><br>
                <strong>2. Row</strong> — creates a horizontal group of columns. Always goes inside a container.<br><br>
                <strong>3. Columns</strong> — the actual content areas. They must always be inside a row. Numbers must add up to 12.</p>
            </div>

            <div class="info-card">
                <div class="info-card-title">📱 Responsive Breakpoints</div>
                <p>
                <span class="class-pill">.col-</span> All screen sizes<br>
                <span class="class-pill green">.col-sm-</span> ≥ 576px (phones landscape)<br>
                <span class="class-pill yellow">.col-md-</span> ≥ 768px (tablets)<br>
                <span class="class-pill pink">.col-lg-</span> ≥ 992px (desktops)<br>
                <span class="class-pill">.col-xl-</span> ≥ 1200px (large desktops)
                </p>
            </div>

            <div class="info-card">
                <div class="info-card-title">💡 Key Rule</div>
                <p>Column numbers in a single row should always add up to 12. For example: <code>col-4 + col-4 + col-4 = 12</code> gives you three equal columns. <code>col-8 + col-4 = 12</code> gives you a wide main area and a sidebar.</p>
            </div>
        `,
                controls: `
            <span class="control-label">Column Layout</span>
            <select class="control-select" id="grid-layout" onchange="updatePreview()">
                <option value="equal3">3 Equal Columns (4+4+4)</option>
                <option value="equal2">2 Equal Columns (6+6)</option>
                <option value="sidebar">Main + Sidebar (8+4)</option>
                <option value="equal4">4 Equal Columns (3+3+3+3)</option>
                <option value="auto">Auto Width Columns</option>
            </select>
            <span class="control-label">Responsive Breakpoint</span>
            <select class="control-select" id="grid-bp" onchange="updatePreview()">
                <option value="">col- (always stacked on mobile)</option>
                <option value="sm">col-sm- (stacks below 576px)</option>
                <option value="md" selected>col-md- (stacks below 768px)</option>
                <option value="lg">col-lg- (stacks below 992px)</option>
            </select>
            <span class="control-label">Gap / Gutter</span>
            <select class="control-select" id="grid-gutter" onchange="updatePreview()">
                <option value="g-0">g-0 (no gap)</option>
                <option value="g-2">g-2 (small gap)</option>
                <option value="g-3" selected>g-3 (default gap)</option>
                <option value="g-4">g-4 (large gap)</option>
                <option value="gx-4 gy-2">gx-4 gy-2 (different X/Y gaps)</option>
            </select>
        `,
                getPreview: () => {
                    const layout = document.getElementById('grid-layout')?.value || 'equal3';
                    const bp = document.getElementById('grid-bp')?.value || 'md';
                    const gutter = document.getElementById('grid-gutter')?.value || 'g-3';
                    const bpStr = bp ? `${bp}-` : '';
                    let cols = '';
                    const colStyle = 'style="background:#dbeafe;border:2px solid #93c5fd;padding:20px;border-radius:4px;text-align:center;font-family:monospace;font-weight:bold;color:#1e40af;"';

                    if (layout === 'equal3') cols = `<div class="col-${bpStr}4" ${colStyle}>col-${bpStr}4</div><div class="col-${bpStr}4" ${colStyle}>col-${bpStr}4</div><div class="col-${bpStr}4" ${colStyle}>col-${bpStr}4</div>`;
                    else if (layout === 'equal2') cols = `<div class="col-${bpStr}6" ${colStyle}>col-${bpStr}6</div><div class="col-${bpStr}6" ${colStyle}>col-${bpStr}6</div>`;
                    else if (layout === 'sidebar') cols = `<div class="col-${bpStr}8" ${colStyle} style="background:#dcfce7;border:2px solid #86efac;padding:20px;border-radius:4px;text-align:center;font-family:monospace;font-weight:bold;color:#166534;">col-${bpStr}8 (Main)</div><div class="col-${bpStr}4" ${colStyle}>col-${bpStr}4 (Sidebar)</div>`;
                    else if (layout === 'equal4') cols = `<div class="col-${bpStr}3" ${colStyle}>col-${bpStr}3</div><div class="col-${bpStr}3" ${colStyle}>col-${bpStr}3</div><div class="col-${bpStr}3" ${colStyle}>col-${bpStr}3</div><div class="col-${bpStr}3" ${colStyle}>col-${bpStr}3</div>`;
                    else cols = `<div class="col" ${colStyle}>col (auto)</div><div class="col" ${colStyle}>col (auto)</div><div class="col" ${colStyle}>col (auto)</div>`;

                    return `<div class="container-fluid"><div class="row ${gutter}">${cols}</div></div>`;
                },
                getCode: () => {
                    const layout = document.getElementById('grid-layout')?.value || 'equal3';
                    const bp = document.getElementById('grid-bp')?.value || 'md';
                    const gutter = document.getElementById('grid-gutter')?.value || 'g-3';
                    const bpStr = bp ? `${bp}-` : '';
                    let colsCode = '';
                    if (layout === 'equal3') colsCode = `  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}4"</span>&gt;Column 1&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}4"</span>&gt;Column 2&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}4"</span>&gt;Column 3&lt;/<span class="tag">div</span>&gt;`;
                    else if (layout === 'equal2') colsCode = `  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}6"</span>&gt;Column 1&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}6"</span>&gt;Column 2&lt;/<span class="tag">div</span>&gt;`;
                    else if (layout === 'sidebar') colsCode = `  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}8"</span>&gt;Main Content&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}4"</span>&gt;Sidebar&lt;/<span class="tag">div</span>&gt;`;
                    else if (layout === 'equal4') colsCode = `  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}3"</span>&gt;Col 1&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}3"</span>&gt;Col 2&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}3"</span>&gt;Col 3&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col-${bpStr}3"</span>&gt;Col 4&lt;/<span class="tag">div</span>&gt;`;
                    else colsCode = `  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col"</span>&gt;Auto&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col"</span>&gt;Auto&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"col"</span>&gt;Auto&lt;/<span class="tag">div</span>&gt;`;
                    return `&lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"container"</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"row ${gutter}"</span>&gt;\n${colsCode}\n  &lt;/<span class="tag">div</span>&gt;\n&lt;/<span class="tag">div</span>&gt;`;
                }
            },

            typography: {
                explain: `
            <h2 class="explain-title">Typography Classes</h2>
            <p class="explain-desc">Bootstrap provides ready-made classes to control how text looks — headings, sizes, alignment, weights, and colors — all without writing custom CSS.</p>
            <div class="info-card">
                <div class="info-card-title">📏 Heading Sizes</div>
                <p>Use <span class="class-pill">.h1</span> through <span class="class-pill">.h6</span> on any element to make it look like that heading level, even if it's a &lt;p&gt; or &lt;div&gt;.<br><br>Or use <span class="class-pill">.display-1</span> through <span class="class-pill">.display-6</span> for hero-sized, extra bold text.</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">↔️ Text Alignment</div>
                <p><span class="class-pill">.text-start</span> Left align &nbsp;|&nbsp; <span class="class-pill green">.text-center</span> Center &nbsp;|&nbsp; <span class="class-pill yellow">.text-end</span> Right align<br><br>Works responsively: <span class="class-pill">.text-md-center</span> centers only on tablets and up.</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">🎨 Text Colors</div>
                <p><span class="class-pill">.text-primary</span> <span class="class-pill green">.text-success</span> <span class="class-pill yellow">.text-warning</span> <span class="class-pill pink">.text-danger</span> <span class="class-pill">.text-muted</span> <span class="class-pill">.text-dark</span></p>
            </div>
            <div class="info-card">
                <div class="info-card-title">⚖️ Font Weight & Style</div>
                <p><span class="class-pill">.fw-bold</span> <span class="class-pill green">.fw-light</span> <span class="class-pill yellow">.fw-normal</span> <span class="class-pill">.fst-italic</span> <span class="class-pill pink">.text-decoration-underline</span></p>
            </div>
        `,
                controls: `
            <span class="control-label">Heading Size</span>
            <select class="control-select" id="typo-size" onchange="updatePreview()">
                <option value="display-1">display-1 (Biggest)</option>
                <option value="display-3">display-3</option>
                <option value="h1">h1</option>
                <option value="h3" selected>h3</option>
                <option value="h5">h5 (Smallest heading)</option>
            </select>
            <span class="control-label">Alignment</span>
            <div class="toggle-group" id="typo-align">
                <div class="toggle-chip active" onclick="toggleChip(this,'typo-align')">text-start</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-align')">text-center</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-align')">text-end</div>
            </div>
            <span class="control-label">Text Color</span>
            <div class="toggle-group" id="typo-color">
                <div class="toggle-chip active" onclick="toggleChip(this,'typo-color')">text-dark</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-color')">text-primary</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-color')">text-danger</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-color')">text-success</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-color')">text-muted</div>
            </div>
            <span class="control-label">Weight</span>
            <div class="toggle-group" id="typo-weight">
                <div class="toggle-chip active" onclick="toggleChip(this,'typo-weight')">fw-normal</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-weight')">fw-bold</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-weight')">fw-light</div>
                <div class="toggle-chip" onclick="toggleChip(this,'typo-weight')">fst-italic</div>
            </div>
        `,
                getPreview: () => {
                    const size = document.getElementById('typo-size')?.value || 'h3';
                    const align = document.querySelector('#typo-align .active')?.textContent || 'text-start';
                    const color = document.querySelector('#typo-color .active')?.textContent || 'text-dark';
                    const weight = document.querySelector('#typo-weight .active')?.textContent || 'fw-normal';
                    return `<p class="${size} ${align} ${color} ${weight}">The quick brown fox jumps over the lazy dog</p>
                    <p class="text-muted mt-3">Classes applied: <code>.${size} .${align} .${color} .${weight}</code></p>
                    <hr>
                    <p class="lead">This is a .lead paragraph — larger and lighter than normal text.</p>
                    <p class="small text-muted">This is .small text — smaller than normal body text.</p>`;
                },
                getCode: () => {
                    const size = document.getElementById('typo-size')?.value || 'h3';
                    const align = document.querySelector('#typo-align .active')?.textContent || 'text-start';
                    const color = document.querySelector('#typo-color .active')?.textContent || 'text-dark';
                    const weight = document.querySelector('#typo-weight .active')?.textContent || 'fw-normal';
                    return `&lt;<span class="tag">p</span> <span class="attr">class</span>=<span class="val">"${size} ${align} ${color} ${weight}"</span>&gt;\n  The quick brown fox jumps over the lazy dog\n&lt;/<span class="tag">p</span>&gt;\n\n<span class="comment">/* Other useful classes: */</span>\n&lt;<span class="tag">p</span> <span class="attr">class</span>=<span class="val">"lead"</span>&gt;Larger intro text&lt;/<span class="tag">p</span>&gt;\n&lt;<span class="tag">p</span> <span class="attr">class</span>=<span class="val">"small text-muted"</span>&gt;Small muted text&lt;/<span class="tag">p</span>&gt;`;
                }
            },

            buttons: {
                explain: `
            <h2 class="explain-title">Buttons</h2>
            <p class="explain-desc">Bootstrap buttons are created by combining <code>.btn</code> with a variant class. Every button needs both classes. You can use them on &lt;button&gt;, &lt;a&gt;, or &lt;input&gt; elements.</p>
            <div class="info-card">
                <div class="info-card-title">🎨 Solid Button Variants</div>
                <p><span class="class-pill">.btn-primary</span> <span class="class-pill green">.btn-success</span> <span class="class-pill yellow">.btn-warning</span> <span class="class-pill pink">.btn-danger</span> <span class="class-pill">.btn-dark</span> <span class="class-pill">.btn-secondary</span> <span class="class-pill green">.btn-info</span> <span class="class-pill">.btn-light</span></p>
            </div>
            <div class="info-card">
                <div class="info-card-title">🔲 Outline Button Variants</div>
                <p>Add <span class="class-pill">.btn-outline-*</span> for a transparent button with just a border and colored text. Same variant names apply: <span class="class-pill">.btn-outline-primary</span>, <span class="class-pill green">.btn-outline-success</span>, etc.</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">📐 Sizes</div>
                <p><span class="class-pill">.btn-lg</span> for a large button &nbsp;|&nbsp; <span class="class-pill green">.btn-sm</span> for a small button.<br><br>Add <span class="class-pill yellow">.w-100</span> or <span class="class-pill">.d-block</span> to make a button stretch full width.</p>
            </div>
        `,
                controls: `
            <span class="control-label">Button Style</span>
            <div class="toggle-group" id="btn-style">
                <div class="toggle-chip active" onclick="toggleChip(this,'btn-style')">Solid</div>
                <div class="toggle-chip" onclick="toggleChip(this,'btn-style')">Outline</div>
            </div>
            <span class="control-label">Variant</span>
            <div class="toggle-group" id="btn-variant">
                <div class="toggle-chip active" onclick="toggleChip(this,'btn-variant')">primary</div>
                <div class="toggle-chip" onclick="toggleChip(this,'btn-variant')">success</div>
                <div class="toggle-chip" onclick="toggleChip(this,'btn-variant')">danger</div>
                <div class="toggle-chip" onclick="toggleChip(this,'btn-variant')">warning</div>
                <div class="toggle-chip" onclick="toggleChip(this,'btn-variant')">dark</div>
                <div class="toggle-chip" onclick="toggleChip(this,'btn-variant')">secondary</div>
            </div>
            <span class="control-label">Size</span>
            <div class="toggle-group" id="btn-size">
                <div class="toggle-chip" onclick="toggleChip(this,'btn-size')">btn-sm</div>
                <div class="toggle-chip active" onclick="toggleChip(this,'btn-size')">normal</div>
                <div class="toggle-chip" onclick="toggleChip(this,'btn-size')">btn-lg</div>
            </div>
        `,
                getPreview: () => {
                    const style = document.querySelector('#btn-style .active')?.textContent || 'Solid';
                    const variant = document.querySelector('#btn-variant .active')?.textContent || 'primary';
                    const size = document.querySelector('#btn-size .active')?.textContent || 'normal';
                    const prefix = style === 'Outline' ? 'btn-outline-' : 'btn-';
                    const sizeClass = size === 'normal' ? '' : size;
                    const cls = `btn ${prefix}${variant} ${sizeClass}`.trim();
                    return `<div class="d-flex gap-3 flex-wrap align-items-center">
                <button class="${cls}">Click Me</button>
                <button class="${cls}" disabled>Disabled</button>
            </div>
            <hr class="my-4">
            <p class="fw-bold mb-2">All Variants at a Glance:</p>
            <div class="d-flex gap-2 flex-wrap">
                <button class="btn btn-primary btn-sm">primary</button>
                <button class="btn btn-success btn-sm">success</button>
                <button class="btn btn-danger btn-sm">danger</button>
                <button class="btn btn-warning btn-sm">warning</button>
                <button class="btn btn-dark btn-sm">dark</button>
                <button class="btn btn-secondary btn-sm">secondary</button>
                <button class="btn btn-outline-primary btn-sm">outline</button>
            </div>`;
                },
                getCode: () => {
                    const style = document.querySelector('#btn-style .active')?.textContent || 'Solid';
                    const variant = document.querySelector('#btn-variant .active')?.textContent || 'primary';
                    const size = document.querySelector('#btn-size .active')?.textContent || 'normal';
                    const prefix = style === 'Outline' ? 'btn-outline-' : 'btn-';
                    const sizeClass = size === 'normal' ? '' : ` ${size}`;
                    return `&lt;<span class="tag">button</span> <span class="attr">class</span>=<span class="val">"btn ${prefix}${variant}${sizeClass}"</span>&gt;\n  Click Me\n&lt;/<span class="tag">button</span>&gt;\n\n<span class="comment">/* Disabled state */</span>\n&lt;<span class="tag">button</span> <span class="attr">class</span>=<span class="val">"btn ${prefix}${variant}${sizeClass}"</span> <span class="attr">disabled</span>&gt;\n  Disabled\n&lt;/<span class="tag">button</span>&gt;`;
                }
            },

            alerts: {
                explain: `
            <h2 class="explain-title">Alerts</h2>
            <p class="explain-desc">Alerts are contextual feedback messages. They use the same color variants as buttons, so once you learn the naming pattern, everything just clicks.</p>
            <div class="info-card">
                <div class="info-card-title">🔔 Basic Structure</div>
                <p>Every alert needs <span class="class-pill">.alert</span> plus a variant: <span class="class-pill green">.alert-success</span> <span class="class-pill pink">.alert-danger</span> <span class="class-pill yellow">.alert-warning</span> <span class="class-pill">.alert-info</span> <span class="class-pill">.alert-primary</span> <span class="class-pill">.alert-dark</span></p>
            </div>
            <div class="info-card">
                <div class="info-card-title">✖️ Dismissible Alerts</div>
                <p>Add <span class="class-pill">.alert-dismissible</span> and a close button inside to allow the user to close the alert. Requires Bootstrap's JavaScript.</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">🔗 Alert with Links</div>
                <p>Use the <span class="class-pill">.alert-link</span> class on anchor tags inside alerts to get a properly styled link that matches the alert color.</p>
            </div>
        `,
                controls: `
            <span class="control-label">Alert Variant</span>
            <div class="toggle-group" id="alert-variant">
                <div class="toggle-chip active" onclick="toggleChip(this,'alert-variant')">success</div>
                <div class="toggle-chip" onclick="toggleChip(this,'alert-variant')">danger</div>
                <div class="toggle-chip" onclick="toggleChip(this,'alert-variant')">warning</div>
                <div class="toggle-chip" onclick="toggleChip(this,'alert-variant')">info</div>
                <div class="toggle-chip" onclick="toggleChip(this,'alert-variant')">primary</div>
                <div class="toggle-chip" onclick="toggleChip(this,'alert-variant')">dark</div>
            </div>
            <span class="control-label">Options</span>
            <div class="toggle-group" id="alert-options">
                <div class="toggle-chip" onclick="toggleChip(this,'alert-options')">dismissible</div>
                <div class="toggle-chip" onclick="toggleChip(this,'alert-options')">with link</div>
            </div>
        `,
                getPreview: () => {
                    const variant = document.querySelector('#alert-variant .active')?.textContent || 'success';
                    const isDismissible = document.querySelector('#alert-options .active')?.textContent === 'dismissible';
                    const hasLink = document.querySelector('#alert-options .active')?.textContent === 'with link';
                    let inner = isDismissible
                        ? `<div class="alert alert-${variant} alert-dismissible fade show" role="alert">This is a <strong>${variant}</strong> dismissible alert! <button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`
                        : hasLink
                            ? `<div class="alert alert-${variant}" role="alert">This is a <strong>${variant}</strong> alert with a <a href="#" class="alert-link">linked action</a>!</div>`
                            : `<div class="alert alert-${variant}" role="alert">This is a <strong>${variant}</strong> alert message!</div>`;
                    return inner + `<hr class="my-3"><p class="fw-bold mb-2">All variants:</p><div class="d-flex flex-column gap-2">${['success', 'danger', 'warning', 'info'].map(v => `<div class="alert alert-${v} py-2 mb-0" role="alert">.alert-${v}</div>`).join('')}</div>`;
                },
                getCode: () => {
                    const variant = document.querySelector('#alert-variant .active')?.textContent || 'success';
                    const isDismissible = document.querySelector('#alert-options .active')?.textContent === 'dismissible';
                    if (isDismissible) {
                        return `&lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"alert alert-${variant} alert-dismissible fade show"</span> <span class="attr">role</span>=<span class="val">"alert"</span>&gt;\n  Your message here\n  &lt;<span class="tag">button</span> <span class="attr">type</span>=<span class="val">"button"</span> <span class="attr">class</span>=<span class="val">"btn-close"</span>\n    <span class="attr">data-bs-dismiss</span>=<span class="val">"alert"</span>&gt;&lt;/<span class="tag">button</span>&gt;\n&lt;/<span class="tag">div</span>&gt;`;
                    }
                    return `&lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"alert alert-${variant}"</span> <span class="attr">role</span>=<span class="val">"alert"</span>&gt;\n  Your message here\n&lt;/<span class="tag">div</span>&gt;`;
                }
            },

            cards: {
                explain: `
            <h2 class="explain-title">Cards</h2>
            <p class="explain-desc">Cards are flexible content containers with optional header, footer, image, and body sections. They are one of the most commonly used Bootstrap components in modern web design.</p>
            <div class="info-card">
                <div class="info-card-title">🃏 Card Anatomy</div>
                <p><span class="class-pill">.card</span> — outer wrapper<br><span class="class-pill green">.card-img-top</span> — image at the top<br><span class="class-pill yellow">.card-body</span> — main content area<br><span class="class-pill pink">.card-title</span> — heading inside body<br><span class="class-pill">.card-text</span> — paragraph inside body<br><span class="class-pill green">.card-footer</span> — bottom section</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">🎨 Card Styling</div>
                <p>Use <span class="class-pill">.text-bg-primary</span>, <span class="class-pill green">.text-bg-success</span>, etc. to give cards a colored background.<br><br>Add <span class="class-pill">.border-0</span> and <span class="class-pill yellow">.shadow</span> or <span class="class-pill">.shadow-sm</span> for a cleaner look.</p>
            </div>
        `,
                controls: `
            <span class="control-label">Show Sections</span>
            <div class="toggle-group" id="card-sections">
                <div class="toggle-chip active" onclick="multiToggle(this,'card-sections')">image</div>
                <div class="toggle-chip active" onclick="multiToggle(this,'card-sections')">header</div>
                <div class="toggle-chip active" onclick="multiToggle(this,'card-sections')">footer</div>
                <div class="toggle-chip active" onclick="multiToggle(this,'card-sections')">button</div>
            </div>
            <span class="control-label">Card Color</span>
            <div class="toggle-group" id="card-color">
                <div class="toggle-chip active" onclick="toggleChip(this,'card-color')">none</div>
                <div class="toggle-chip" onclick="toggleChip(this,'card-color')">primary</div>
                <div class="toggle-chip" onclick="toggleChip(this,'card-color')">success</div>
                <div class="toggle-chip" onclick="toggleChip(this,'card-color')">warning</div>
            </div>
            <span class="control-label">Shadow</span>
            <div class="toggle-group" id="card-shadow">
                <div class="toggle-chip active" onclick="toggleChip(this,'card-shadow')">none</div>
                <div class="toggle-chip" onclick="toggleChip(this,'card-shadow')">shadow-sm</div>
                <div class="toggle-chip" onclick="toggleChip(this,'card-shadow')">shadow</div>
                <div class="toggle-chip" onclick="toggleChip(this,'card-shadow')">shadow-lg</div>
            </div>
        `,
                getPreview: () => {
                    const active = Array.from(document.querySelectorAll('#card-sections .active') || []).map(el => el.textContent);
                    const color = document.querySelector('#card-color .active')?.textContent || 'none';
                    const shadow = document.querySelector('#card-shadow .active')?.textContent || 'none';
                    const colorClass = color !== 'none' ? `text-bg-${color}` : '';
                    const shadowClass = shadow !== 'none' ? shadow : '';
                    return `<div class="row justify-content-center">
                <div class="col-md-6">
                    <div class="card ${colorClass} ${shadowClass}" style="max-width:340px;margin:auto;">
                        ${active.includes('image') ? '<img src="https://picsum.photos/340/160?random=1" class="card-img-top" alt="card image">' : ''}
                        ${active.includes('header') ? `<div class="card-header fw-bold">Card Header</div>` : ''}
                        <div class="card-body">
                            <h5 class="card-title">Card Title</h5>
                            <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                            ${active.includes('button') ? '<a href="#" class="btn btn-primary">Go somewhere</a>' : ''}
                        </div>
                        ${active.includes('footer') ? `<div class="card-footer text-muted">Card Footer</div>` : ''}
                    </div>
                </div>
            </div>`;
                },
                getCode: () => {
                    return `&lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"card"</span>&gt;\n  &lt;<span class="tag">img</span> <span class="attr">src</span>=<span class="val">"image.jpg"</span> <span class="attr">class</span>=<span class="val">"card-img-top"</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"card-header"</span>&gt;Header&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"card-body"</span>&gt;\n    &lt;<span class="tag">h5</span> <span class="attr">class</span>=<span class="val">"card-title"</span>&gt;Title&lt;/<span class="tag">h5</span>&gt;\n    &lt;<span class="tag">p</span> <span class="attr">class</span>=<span class="val">"card-text"</span>&gt;Description&lt;/<span class="tag">p</span>&gt;\n    &lt;<span class="tag">a</span> <span class="attr">href</span>=<span class="val">"#"</span> <span class="attr">class</span>=<span class="val">"btn btn-primary"</span>&gt;Go somewhere&lt;/<span class="tag">a</span>&gt;\n  &lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"card-footer"</span>&gt;Footer&lt;/<span class="tag">div</span>&gt;\n&lt;/<span class="tag">div</span>&gt;`;
                }
            },

            navbar: {
                explain: `
            <h2 class="explain-title">Navbar</h2>
            <p class="explain-desc">The Bootstrap navbar is a powerful responsive navigation header. It automatically collapses into a hamburger menu on smaller screens.</p>
            <div class="info-card">
                <div class="info-card-title">🧩 Key Classes</div>
                <p><span class="class-pill">.navbar</span> — base class<br><span class="class-pill green">.navbar-expand-lg</span> — expands on large screens, collapses below<br><span class="class-pill yellow">.navbar-brand</span> — your logo or site name<br><span class="class-pill pink">.navbar-toggler</span> — the hamburger button<br><span class="class-pill">.nav-link</span> — individual navigation links<br><span class="class-pill green">.active</span> — marks the current page link</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">🎨 Color Schemes</div>
                <p>Use <span class="class-pill">.navbar-dark</span> with dark backgrounds like <span class="class-pill green">.bg-dark</span>, <span class="class-pill pink">.bg-primary</span>.<br>Use <span class="class-pill yellow">.navbar-light</span> with light backgrounds like <span class="class-pill">.bg-light</span>, <span class="class-pill green">.bg-white</span>.</p>
            </div>
        `,
                controls: `
            <span class="control-label">Navbar Theme</span>
            <div class="toggle-group" id="nav-theme">
                <div class="toggle-chip active" onclick="toggleChip(this,'nav-theme')">dark/bg-dark</div>
                <div class="toggle-chip" onclick="toggleChip(this,'nav-theme')">light/bg-light</div>
                <div class="toggle-chip" onclick="toggleChip(this,'nav-theme')">dark/bg-primary</div>
            </div>
            <span class="control-label">Expand Breakpoint</span>
            <div class="toggle-group" id="nav-expand">
                <div class="toggle-chip" onclick="toggleChip(this,'nav-expand')">navbar-expand-sm</div>
                <div class="toggle-chip active" onclick="toggleChip(this,'nav-expand')">navbar-expand-lg</div>
                <div class="toggle-chip" onclick="toggleChip(this,'nav-expand')">navbar-expand</div>
            </div>
        `,
                getPreview: () => {
                    const theme = document.querySelector('#nav-theme .active')?.textContent || 'dark/bg-dark';
                    const expand = document.querySelector('#nav-expand .active')?.textContent || 'navbar-expand-lg';
                    const [color, bg] = theme.split('/');
                    return `<nav class="navbar ${expand} ${color} ${bg} rounded">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#">MyBrand</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navDemo">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navDemo">
                        <ul class="navbar-nav me-auto">
                            <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">About</a></li>
                            <li class="nav-item"><a class="nav-link" href="#">Services</a></li>
                        </ul>
                        <button class="btn btn-outline-light btn-sm">Sign In</button>
                    </div>
                </div>
            </nav>`;
                },
                getCode: () => {
                    return `&lt;<span class="tag">nav</span> <span class="attr">class</span>=<span class="val">"navbar navbar-expand-lg navbar-dark bg-dark"</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"container"</span>&gt;\n    &lt;<span class="tag">a</span> <span class="attr">class</span>=<span class="val">"navbar-brand"</span> <span class="attr">href</span>=<span class="val">"#"</span>&gt;Brand&lt;/<span class="tag">a</span>&gt;\n    &lt;<span class="tag">button</span> <span class="attr">class</span>=<span class="val">"navbar-toggler"</span>\n      <span class="attr">data-bs-toggle</span>=<span class="val">"collapse"</span>\n      <span class="attr">data-bs-target</span>=<span class="val">"#nav"</span>&gt;\n      &lt;<span class="tag">span</span> <span class="attr">class</span>=<span class="val">"navbar-toggler-icon"</span>&gt;&lt;/<span class="tag">span</span>&gt;\n    &lt;/<span class="tag">button</span>&gt;\n    &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"collapse navbar-collapse"</span> <span class="attr">id</span>=<span class="val">"nav"</span>&gt;\n      &lt;<span class="tag">ul</span> <span class="attr">class</span>=<span class="val">"navbar-nav"</span>&gt;\n        &lt;<span class="tag">li</span> <span class="attr">class</span>=<span class="val">"nav-item"</span>&gt;\n          &lt;<span class="tag">a</span> <span class="attr">class</span>=<span class="val">"nav-link active"</span> <span class="attr">href</span>=<span class="val">"#"</span>&gt;Home&lt;/<span class="tag">a</span>&gt;\n        &lt;/<span class="tag">li</span>&gt;\n      &lt;/<span class="tag">ul</span>&gt;\n    &lt;/<span class="tag">div</span>&gt;\n  &lt;/<span class="tag">div</span>&gt;\n&lt;/<span class="tag">nav</span>&gt;`;
                }
            },

            spacing: {
                explain: `
            <h2 class="explain-title">Spacing — Margin & Padding</h2>
            <p class="explain-desc">Bootstrap uses a consistent shorthand system for spacing. Once you understand the pattern, you can apply any margin or padding without writing a single line of CSS.</p>
            <div class="info-card">
                <div class="info-card-title">🔤 The Pattern: {property}{sides}-{size}</div>
                <p><strong>Property:</strong> <span class="class-pill">m</span> for margin &nbsp;|&nbsp; <span class="class-pill green">p</span> for padding<br><br>
                <strong>Sides:</strong> <span class="class-pill yellow">t</span> top &nbsp;|&nbsp; <span class="class-pill">b</span> bottom &nbsp;|&nbsp; <span class="class-pill pink">s</span> start(left) &nbsp;|&nbsp; <span class="class-pill">e</span> end(right) &nbsp;|&nbsp; <span class="class-pill green">x</span> left+right &nbsp;|&nbsp; <span class="class-pill yellow">y</span> top+bottom &nbsp;|&nbsp; <span class="class-pill">blank</span> all sides<br><br>
                <strong>Size:</strong> <span class="class-pill">0</span> none &nbsp;|&nbsp; <span class="class-pill green">1</span> 4px &nbsp;|&nbsp; <span class="class-pill yellow">2</span> 8px &nbsp;|&nbsp; <span class="class-pill">3</span> 16px &nbsp;|&nbsp; <span class="class-pill pink">4</span> 24px &nbsp;|&nbsp; <span class="class-pill">5</span> 48px &nbsp;|&nbsp; <span class="class-pill green">auto</span> auto</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">💡 Examples</div>
                <p><span class="class-pill">.mt-3</span> — margin-top: 16px<br><span class="class-pill green">.px-4</span> — padding left and right: 24px<br><span class="class-pill yellow">.my-5</span> — margin top and bottom: 48px<br><span class="class-pill">.ms-auto</span> — margin-left: auto (pushes element right)</p>
            </div>
        `,
                controls: `
            <span class="control-label">Property</span>
            <div class="toggle-group" id="sp-prop">
                <div class="toggle-chip active" onclick="toggleChip(this,'sp-prop')">m (margin)</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-prop')">p (padding)</div>
            </div>
            <span class="control-label">Side</span>
            <div class="toggle-group" id="sp-side">
                <div class="toggle-chip active" onclick="toggleChip(this,'sp-side')">all</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-side')">t</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-side')">b</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-side')">x</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-side')">y</div>
            </div>
            <span class="control-label">Size (0–5)</span>
            <div class="toggle-group" id="sp-size">
                <div class="toggle-chip" onclick="toggleChip(this,'sp-size')">0</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-size')">1</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-size')">2</div>
                <div class="toggle-chip active" onclick="toggleChip(this,'sp-size')">3</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-size')">4</div>
                <div class="toggle-chip" onclick="toggleChip(this,'sp-size')">5</div>
            </div>
        `,
                getPreview: () => {
                    const prop = document.querySelector('#sp-prop .active')?.textContent.split(' ')[0] || 'm';
                    const side = document.querySelector('#sp-side .active')?.textContent || 'all';
                    const size = document.querySelector('#sp-size .active')?.textContent || '3';
                    const sideStr = side === 'all' ? '' : side;
                    const cls = `${prop}${sideStr}-${size}`;
                    return `<div style="background:#e0e7ff;border:2px dashed #6366f1;border-radius:6px;display:inline-block;">
                <div class="bg-primary text-white rounded ${cls}" style="font-family:monospace;font-weight:bold;">.${cls} applied here</div>
            </div>
            <p class="mt-4 text-muted">The <strong>blue box</strong> has <code>.${cls}</code> applied. The dashed border shows the outer container so you can see the spacing effect.</p>`;
                },
                getCode: () => {
                    const prop = document.querySelector('#sp-prop .active')?.textContent.split(' ')[0] || 'm';
                    const side = document.querySelector('#sp-side .active')?.textContent || 'all';
                    const size = document.querySelector('#sp-size .active')?.textContent || '3';
                    const sideStr = side === 'all' ? '' : side;
                    const cls = `${prop}${sideStr}-${size}`;
                    return `&lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"${cls}"</span>&gt;\n  Content with spacing\n&lt;/<span class="tag">div</span>&gt;\n\n<span class="comment">/* Combined example */</span>\n&lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"mt-3 px-4 pb-2"</span>&gt;\n  Multiple spacing classes\n&lt;/<span class="tag">div</span>&gt;`;
                }
            },

            flex: {
                explain: `
            <h2 class="explain-title">Flexbox Utilities</h2>
            <p class="explain-desc">Bootstrap wraps CSS flexbox into simple utility classes. No need to write custom flexbox — just add classes to your HTML.</p>
            <div class="info-card">
                <div class="info-card-title">↔️ Core Classes</div>
                <p><span class="class-pill">.d-flex</span> — activates flexbox<br><span class="class-pill green">.flex-row</span> / <span class="class-pill green">.flex-column</span> — direction<br><span class="class-pill yellow">.justify-content-*</span> — align along main axis<br><span class="class-pill pink">.align-items-*</span> — align along cross axis<br><span class="class-pill">.gap-*</span> — space between items</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">📌 justify-content values</div>
                <p><span class="class-pill">start</span> <span class="class-pill green">center</span> <span class="class-pill yellow">end</span> <span class="class-pill pink">between</span> <span class="class-pill">around</span> <span class="class-pill green">evenly</span></p>
            </div>
            <div class="info-card">
                <div class="info-card-title">📌 align-items values</div>
                <p><span class="class-pill">start</span> <span class="class-pill green">center</span> <span class="class-pill yellow">end</span> <span class="class-pill pink">stretch</span> <span class="class-pill">baseline</span></p>
            </div>
        `,
                controls: `
            <span class="control-label">Direction</span>
            <div class="toggle-group" id="flex-dir">
                <div class="toggle-chip active" onclick="toggleChip(this,'flex-dir')">flex-row</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-dir')">flex-column</div>
            </div>
            <span class="control-label">justify-content</span>
            <div class="toggle-group" id="flex-justify">
                <div class="toggle-chip active" onclick="toggleChip(this,'flex-justify')">start</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-justify')">center</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-justify')">end</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-justify')">between</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-justify')">around</div>
            </div>
            <span class="control-label">align-items</span>
            <div class="toggle-group" id="flex-align">
                <div class="toggle-chip" onclick="toggleChip(this,'flex-align')">start</div>
                <div class="toggle-chip active" onclick="toggleChip(this,'flex-align')">center</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-align')">end</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-align')">stretch</div>
            </div>
            <span class="control-label">Gap</span>
            <div class="toggle-group" id="flex-gap">
                <div class="toggle-chip" onclick="toggleChip(this,'flex-gap')">gap-0</div>
                <div class="toggle-chip active" onclick="toggleChip(this,'flex-gap')">gap-2</div>
                <div class="toggle-chip" onclick="toggleChip(this,'flex-gap')">gap-4</div>
            </div>
        `,
                getPreview: () => {
                    const dir = document.querySelector('#flex-dir .active')?.textContent || 'flex-row';
                    const justify = document.querySelector('#flex-justify .active')?.textContent || 'start';
                    const align = document.querySelector('#flex-align .active')?.textContent || 'center';
                    const gap = document.querySelector('#flex-gap .active')?.textContent || 'gap-2';
                    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
                    const items = colors.map((c, i) => `<div style="background:${c};color:white;padding:12px 18px;border-radius:4px;font-weight:bold;font-family:monospace;">Item ${i + 1}</div>`).join('');
                    return `<div class="d-flex ${dir} justify-content-${justify} align-items-${align} ${gap}" style="background:#f1f5f9;padding:20px;border-radius:8px;min-height:100px;">${items}</div>
                    <p class="mt-3 text-muted">Classes: <code>.d-flex .${dir} .justify-content-${justify} .align-items-${align} .${gap}</code></p>`;
                },
                getCode: () => {
                    const dir = document.querySelector('#flex-dir .active')?.textContent || 'flex-row';
                    const justify = document.querySelector('#flex-justify .active')?.textContent || 'start';
                    const align = document.querySelector('#flex-align .active')?.textContent || 'center';
                    const gap = document.querySelector('#flex-gap .active')?.textContent || 'gap-2';
                    return `&lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"d-flex ${dir} justify-content-${justify} align-items-${align} ${gap}"</span>&gt;\n  &lt;<span class="tag">div</span>&gt;Item 1&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span>&gt;Item 2&lt;/<span class="tag">div</span>&gt;\n  &lt;<span class="tag">div</span>&gt;Item 3&lt;/<span class="tag">div</span>&gt;\n&lt;/<span class="tag">div</span>&gt;`;
                }
            },

            badges: {
                explain: `
            <h2 class="explain-title">Badges & Pills</h2>
            <p class="explain-desc">Badges are small count and labeling components. Pills are just rounded badges. Both are inline elements that sit alongside text.</p>
            <div class="info-card">
                <div class="info-card-title">🏷️ Badge Classes</div>
                <p><span class="class-pill">.badge</span> — base class (always required)<br>Then add a background color: <span class="class-pill green">.bg-primary</span> <span class="class-pill yellow">.bg-success</span> <span class="class-pill pink">.bg-danger</span> <span class="class-pill">.bg-warning</span> <span class="class-pill green">.bg-dark</span></p>
            </div>
            <div class="info-card">
                <div class="info-card-title">💊 Pill Badges</div>
                <p>Add <span class="class-pill">.rounded-pill</span> to make the badge fully rounded — perfect for notification counts and status labels.</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">🔢 Notification Counter Pattern</div>
                <p>Badges are commonly placed inside buttons or headings to show counts. For example: <code>&lt;button&gt;Messages &lt;span class="badge bg-danger"&gt;4&lt;/span&gt;&lt;/button&gt;</code></p>
            </div>
        `,
                controls: `
            <span class="control-label">Badge Color</span>
            <div class="toggle-group" id="badge-color">
                <div class="toggle-chip active" onclick="toggleChip(this,'badge-color')">primary</div>
                <div class="toggle-chip" onclick="toggleChip(this,'badge-color')">success</div>
                <div class="toggle-chip" onclick="toggleChip(this,'badge-color')">danger</div>
                <div class="toggle-chip" onclick="toggleChip(this,'badge-color')">warning</div>
                <div class="toggle-chip" onclick="toggleChip(this,'badge-color')">dark</div>
            </div>
            <span class="control-label">Shape</span>
            <div class="toggle-group" id="badge-shape">
                <div class="toggle-chip active" onclick="toggleChip(this,'badge-shape')">square</div>
                <div class="toggle-chip" onclick="toggleChip(this,'badge-shape')">pill</div>
            </div>
        `,
                getPreview: () => {
                    const color = document.querySelector('#badge-color .active')?.textContent || 'primary';
                    const shape = document.querySelector('#badge-shape .active')?.textContent || 'square';
                    const pill = shape === 'pill' ? 'rounded-pill' : '';
                    return `<h4>Notifications <span class="badge bg-${color} ${pill}">4</span></h4>
                <div class="mt-3 d-flex gap-2 flex-wrap">
                    <span class="badge bg-${color} ${pill}">New</span>
                    <span class="badge bg-${color} ${pill}">Featured</span>
                    <span class="badge bg-${color} ${pill}">Sale</span>
                </div>
                <div class="mt-3">
                    <button class="btn btn-primary">
                        Messages <span class="badge bg-danger">9</span>
                    </button>
                </div>
                <hr>
                <p class="mb-2 fw-bold">All badge colors:</p>
                <div class="d-flex gap-2 flex-wrap">
                    ${['primary', 'success', 'danger', 'warning', 'info', 'dark'].map(c => `<span class="badge bg-${c} ${pill}">${c}</span>`).join('')}
                </div>`;
                },
                getCode: () => {
                    const color = document.querySelector('#badge-color .active')?.textContent || 'primary';
                    const shape = document.querySelector('#badge-shape .active')?.textContent || 'square';
                    const pill = shape === 'pill' ? ' rounded-pill' : '';
                    return `<span class="comment">/* Simple badge */</span>\n&lt;<span class="tag">span</span> <span class="attr">class</span>=<span class="val">"badge bg-${color}${pill}"</span>&gt;New&lt;/<span class="tag">span</span>&gt;\n\n<span class="comment">/* Badge inside a heading */</span>\n&lt;<span class="tag">h4</span>&gt;Notifications \n  &lt;<span class="tag">span</span> <span class="attr">class</span>=<span class="val">"badge bg-${color}${pill}"</span>&gt;4&lt;/<span class="tag">span</span>&gt;\n&lt;/<span class="tag">h4</span>&gt;\n\n<span class="comment">/* Badge inside a button */</span>\n&lt;<span class="tag">button</span> <span class="attr">class</span>=<span class="val">"btn btn-primary"</span>&gt;\n  Messages &lt;<span class="tag">span</span> <span class="attr">class</span>=<span class="val">"badge bg-danger"</span>&gt;9&lt;/<span class="tag">span</span>&gt;\n&lt;/<span class="tag">button</span>&gt;`;
                }
            },

            forms: {
                explain: `
            <h2 class="explain-title">Forms</h2>
            <p class="explain-desc">Bootstrap makes forms clean and consistent with minimal effort. Every form element gets styled by adding a single class.</p>
            <div class="info-card">
                <div class="info-card-title">📝 Form Control Classes</div>
                <p><span class="class-pill">.form-control</span> — styles &lt;input&gt;, &lt;textarea&gt;, &lt;select&gt;<br><span class="class-pill green">.form-label</span> — labels above inputs<br><span class="class-pill yellow">.form-check</span> — wrapper for checkboxes & radios<br><span class="class-pill pink">.form-check-input</span> — the actual checkbox/radio<br><span class="class-pill">.form-check-label</span> — label beside checkbox</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">📐 Sizing</div>
                <p><span class="class-pill">.form-control-lg</span> — large input<br><span class="class-pill green">.form-control-sm</span> — small input<br><br>Wrap everything in <span class="class-pill yellow">.mb-3</span> to add space between form groups.</p>
            </div>
            <div class="info-card">
                <div class="info-card-title">✅ Validation States</div>
                <p>Add <span class="class-pill">.is-valid</span> for green success state and <span class="class-pill pink">.is-invalid</span> for red error state, combined with <span class="class-pill">.valid-feedback</span> / <span class="class-pill green">.invalid-feedback</span> divs for helper text.</p>
            </div>
        `,
                controls: `
            <span class="control-label">Input Size</span>
            <div class="toggle-group" id="form-size">
                <div class="toggle-chip" onclick="toggleChip(this,'form-size')">form-control-sm</div>
                <div class="toggle-chip active" onclick="toggleChip(this,'form-size')">normal</div>
                <div class="toggle-chip" onclick="toggleChip(this,'form-size')">form-control-lg</div>
            </div>
            <span class="control-label">Validation State</span>
            <div class="toggle-group" id="form-valid">
                <div class="toggle-chip active" onclick="toggleChip(this,'form-valid')">none</div>
                <div class="toggle-chip" onclick="toggleChip(this,'form-valid')">is-valid</div>
                <div class="toggle-chip" onclick="toggleChip(this,'form-valid')">is-invalid</div>
            </div>
        `,
                getPreview: () => {
                    const size = document.querySelector('#form-size .active')?.textContent || 'normal';
                    const valid = document.querySelector('#form-valid .active')?.textContent || 'none';
                    const sizeClass = size === 'normal' ? '' : size;
                    const validClass = valid === 'none' ? '' : valid;
                    const feedback = valid === 'is-valid' ? '<div class="valid-feedback">Looks good!</div>' : valid === 'is-invalid' ? '<div class="invalid-feedback">Please enter a valid email.</div>' : '';
                    return `<form>
                <div class="mb-3">
                    <label class="form-label fw-bold">Email address</label>
                    <input type="email" class="form-control ${sizeClass} ${validClass}" placeholder="name@example.com">
                    ${feedback}
                </div>
                <div class="mb-3">
                    <label class="form-label fw-bold">Password</label>
                    <input type="password" class="form-control ${sizeClass}" placeholder="Password">
                </div>
                <div class="mb-3">
                    <label class="form-label fw-bold">Message</label>
                    <textarea class="form-control ${sizeClass}" rows="3" placeholder="Your message..."></textarea>
                </div>
                <div class="mb-3 form-check">
                    <input type="checkbox" class="form-check-input" id="check1">
                    <label class="form-check-label" for="check1">Remember me</label>
                </div>
                <button type="submit" class="btn btn-primary">Submit Form</button>
            </form>`;
                },
                getCode: () => {
                    const size = document.querySelector('#form-size .active')?.textContent || 'normal';
                    const sizeClass = size === 'normal' ? '' : ` ${size}`;
                    return `&lt;<span class="tag">form</span>&gt;\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"mb-3"</span>&gt;\n    &lt;<span class="tag">label</span> <span class="attr">class</span>=<span class="val">"form-label"</span>&gt;Email&lt;/<span class="tag">label</span>&gt;\n    &lt;<span class="tag">input</span> <span class="attr">type</span>=<span class="val">"email"</span> <span class="attr">class</span>=<span class="val">"form-control${sizeClass}"</span>&gt;\n  &lt;/<span class="tag">div</span>&gt;\n\n  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="val">"mb-3 form-check"</span>&gt;\n    &lt;<span class="tag">input</span> <span class="attr">type</span>=<span class="val">"checkbox"</span> <span class="attr">class</span>=<span class="val">"form-check-input"</span> <span class="attr">id</span>=<span class="val">"chk"</span>&gt;\n    &lt;<span class="tag">label</span> <span class="attr">class</span>=<span class="val">"form-check-label"</span> <span class="attr">for</span>=<span class="val">"chk"</span>&gt;Remember me&lt;/<span class="tag">label</span>&gt;\n  &lt;/<span class="tag">div</span>&gt;\n\n  &lt;<span class="tag">button</span> <span class="attr">class</span>=<span class="val">"btn btn-primary"</span>&gt;Submit&lt;/<span class="tag">button</span>&gt;\n&lt;/<span class="tag">form</span>&gt;`;
                }
            }
        };

        let currentTopic = 'grid';

        function loadTopic(topicKey) {
            currentTopic = topicKey;
            const topic = topics[topicKey];

            document.querySelectorAll('.topic-btn').forEach(btn => btn.classList.remove('active'));
            event.currentTarget.classList.add('active');

            document.getElementById('explanation-body').innerHTML = topic.explain;

            document.getElementById('controls-area').innerHTML = topic.controls;

            updatePreview();
        }

        function updatePreview() {
            const topic = topics[currentTopic];
            if (!topic) return;
            try {
                document.getElementById('preview-content').innerHTML = topic.getPreview();
                document.getElementById('code-content').innerHTML = topic.getCode();
            } catch (e) { }
        }

        function switchTab(tab) {
            document.querySelectorAll('.panel-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.panel-content').forEach(c => c.classList.remove('active'));
            event.currentTarget.classList.add('active');
            document.getElementById(`tab-${tab}`).classList.add('active');
            updatePreview();
        }

        function toggleChip(el, groupId) {
            document.querySelectorAll(`#${groupId} .toggle-chip`).forEach(c => c.classList.remove('active'));
            el.classList.add('active');
            updatePreview();
        }

        function multiToggle(el, groupId) {
            el.classList.toggle('active');
            updatePreview();
        }

        // Initial load
        loadTopic('grid');