import c from '../site.config.mjs';

// Theoretical tonnes of pure H2SO4 per tonne of product, from molar masses.
const A = 98.08;
export const factor = { alum: 3 * A / 630.39, ferrous: A / 278.01, zinc: A / 287.56, magnesium: A / 246.47, rock: 7 * A / (2 * 504.3) };
const t = (f, s) => (f / s).toFixed(2);
const need = (f, what) => `<p>By chemistry alone, one tonne of ${what} needs about <strong>${f.toFixed(2)} tonnes of pure H<sub>2</sub>SO<sub>4</sub></strong>. That equals roughly <strong>${t(f, .75)} tonnes of 75% acid</strong> or ${t(f, .98)} tonnes of 98% acid. Real consumption depends on your raw material, process losses and excess acid, so use your own plant figures when ordering.</p>`;

export const industries = [
  {
    slug: 'alum', name: 'Alum', formula: 'Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>', short: 'Aluminium sulphate for water treatment and paper',
    title: 'Spent Sulphuric Acid for Alum Manufacturing', h1: 'Sulphuric spent acid for alum manufacturing plants',
    desc: 'Bulk sulphuric spent acid 75% for alum (aluminium sulphate) plants, supplied by tanker from Kanpur, UP. See acid needed per tonne and what to agree first.',
    lead: 'Alum plants dissolve an alumina source in sulphuric acid. We supply spent acid 75% and sulphuric acid 98% in bulk.',
    body: `<h2>How acid is used in alum production</h2>
<p>Alum here means aluminium sulphate, the coagulant used in water treatment and in paper making. It is made by reacting an alumina source, such as aluminium hydroxide or bauxite, with sulphuric acid.</p>
<p class="eq">2Al(OH)<sub>3</sub> + 3H<sub>2</sub>SO<sub>4</sub> → Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 6H<sub>2</sub>O</p>
<h2>How much acid does one tonne of alum need?</h2>${need(factor.alum, 'alum, counted as Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>·16H<sub>2</sub>O,')}
<h2>What to check in spent acid for alum</h2>
<ul><li><strong>Iron.</strong> It carries into the product, and iron content separates ferric alum from non-ferric alum.</li><li><strong>Organics and colour.</strong> These depend on the process the acid came from and can discolour the alum.</li><li><strong>Heavy metals.</strong> These matter most when the alum will treat drinking water.</li><li><strong>Actual strength.</strong> Adjust the batch to the tested strength of the load, not the nominal 75%.</li></ul>`,
  },
  {
    slug: 'ferrous-sulphate', name: 'Ferrous sulphate', formula: 'FeSO<sub>4</sub>', short: 'Iron salt for agriculture, water treatment and pigments',
    title: 'Spent Sulphuric Acid for Ferrous Sulphate Plants', h1: 'Sulphuric spent acid for ferrous sulphate plants',
    desc: 'Bulk sulphuric spent acid 75% for ferrous sulphate manufacturers, delivered by tanker from Kanpur. Acid needed per tonne and quality points to agree.',
    lead: 'Ferrous sulphate units react iron with dilute sulphuric acid, so 75% acid can be a practical starting point.',
    body: `<h2>How acid is used in ferrous sulphate production</h2>
<p>Iron scrap or turnings are dissolved in dilute sulphuric acid. The solution is then filtered, cooled and crystallised, usually as the heptahydrate.</p>
<p class="eq">Fe + H<sub>2</sub>SO<sub>4</sub> → FeSO<sub>4</sub> + H<sub>2</sub>↑</p>
<p>The reaction gives off hydrogen, which is flammable, so reaction vessels need proper ventilation and no ignition sources.</p>
<h2>How much acid does one tonne of ferrous sulphate need?</h2>${need(factor.ferrous, 'FeSO<sub>4</sub>·7H<sub>2</sub>O')}
<h2>What to check in spent acid for ferrous sulphate</h2>
<ul><li><strong>Dissolved iron.</strong> Often less of a concern here than in other uses, since iron is part of the product.</li><li><strong>Organics.</strong> They can colour the crystals and cause foaming during the reaction.</li><li><strong>Other metals.</strong> Check these against the standard your buyer works to, especially for agricultural or feed use.</li></ul>`,
  },
  {
    slug: 'single-super-phosphate', name: 'Single super phosphate', formula: 'Ca(H<sub>2</sub>PO<sub>4</sub>)<sub>2</sub>', short: 'SSP fertiliser made from rock phosphate',
    title: 'Spent Sulphuric Acid for SSP Fertiliser Plants', h1: 'Sulphuric spent acid for single super phosphate (SSP) plants',
    desc: 'Bulk sulphuric spent acid 75% for single super phosphate (SSP) fertiliser plants, by tanker from Kanpur, UP. Covers the reaction, acid demand and compliance.',
    lead: 'SSP plants treat ground rock phosphate with sulphuric acid. We supply spent acid 75% to them by bulk tanker, for regular monthly or one-off requirements.',
    body: `<h2>How acid is used in SSP production</h2>
<p>Ground rock phosphate is mixed with sulphuric acid, which turns insoluble phosphate into a form that crops can take up. The mix sets in a den and is then cured.</p>
<p class="eq">2Ca<sub>5</sub>F(PO<sub>4</sub>)<sub>3</sub> + 7H<sub>2</sub>SO<sub>4</sub> + 3H<sub>2</sub>O → 3Ca(H<sub>2</sub>PO<sub>4</sub>)<sub>2</sub>·H<sub>2</sub>O + 7CaSO<sub>4</sub> + 2HF↑</p>
<p>The reaction releases toxic fluorine gases, so plants need scrubbing and extraction.</p>
<h2>How much acid does SSP need?</h2>
<p>One tonne of pure fluorapatite needs about ${factor.rock.toFixed(2)} tonnes of H<sub>2</sub>SO<sub>4</sub>, or roughly ${t(factor.rock, .75)} tonnes of 75% acid. Commercial rock is not pure: its P<sub>2</sub>O<sub>5</sub> grade, carbonate content and fineness all change the figure. Use the acid-to-rock ratio from your own plant.</p>
<h2>What to check in spent acid for SSP</h2>
<ul><li><strong>Source process.</strong> CPCB publishes operating procedures for specific spent-acid sources and uses, including SSP. Check that the source you buy is covered by your authorisation.</li><li><strong>Heavy metals and organics.</strong> Fertiliser must meet its own quality limits, so agree these before supply.</li><li><strong>Monthly schedule.</strong> Share your plan early so that tanker movements can be spaced to your storage.</li></ul>`,
  },
  {
    slug: 'zinc', name: 'Zinc', formula: 'ZnSO<sub>4</sub>', short: 'Zinc processing and compounds such as zinc sulphate',
    title: 'Spent Sulphuric Acid for Zinc Processing Units', h1: 'Sulphuric spent acid for zinc manufacturing and processing units',
    desc: 'Bulk sulphuric spent acid 75% and sulphuric acid 98% for zinc processing and zinc sulphate units, supplied by tanker from Kanpur, Uttar Pradesh.',
    lead: 'Zinc units use sulphuric acid to dissolve zinc-bearing material into zinc sulphate. We supply both strengths in bulk.',
    body: `<h2>How acid is used in zinc processing</h2>
<p>Zinc oxide, zinc ash or similar material is leached with dilute sulphuric acid. The resulting solution is purified, then crystallised as zinc sulphate or processed further.</p>
<p class="eq">ZnO + H<sub>2</sub>SO<sub>4</sub> → ZnSO<sub>4</sub> + H<sub>2</sub>O</p>
<h2>How much acid does one tonne of zinc sulphate need?</h2>${need(factor.zinc, 'ZnSO<sub>4</sub>·7H<sub>2</sub>O')}
<h2>What to check in spent acid for zinc</h2>
<ul><li><strong>Iron, lead and cadmium.</strong> These add to your purification load, and zinc sulphate for farming has limits on impurities.</li><li><strong>Chlorides.</strong> They speed up corrosion of process equipment.</li><li><strong>When to choose 98%.</strong> If purification is your bottleneck, 98% acid usually brings in fewer impurities.</li></ul>`,
  },
  {
    slug: 'magnesium', name: 'Magnesium', formula: 'MgSO<sub>4</sub>', short: 'Magnesium processing and compounds such as magnesium sulphate',
    title: 'Spent Sulphuric Acid for Magnesium Processing', h1: 'Sulphuric spent acid for magnesium manufacturing and processing units',
    desc: 'Bulk sulphuric spent acid 75% and sulphuric acid 98% for magnesium processing and magnesium sulphate units. Tanker supply from Kanpur, Uttar Pradesh.',
    lead: 'Magnesium units react magnesite or magnesium oxide with sulphuric acid to make magnesium sulphate. We supply both strengths in bulk.',
    body: `<h2>How acid is used in magnesium processing</h2>
<p>Magnesite or magnesia is added to dilute sulphuric acid. The solution is filtered and crystallised as magnesium sulphate, also known as Epsom salt.</p>
<p class="eq">MgCO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → MgSO<sub>4</sub> + H<sub>2</sub>O + CO<sub>2</sub>↑</p>
<p>When magnesite is used, carbon dioxide causes foaming and can build up in closed spaces. Control the feed rate and ventilate the area.</p>
<h2>How much acid does one tonne of magnesium sulphate need?</h2>${need(factor.magnesium, 'MgSO<sub>4</sub>·7H<sub>2</sub>O')}
<h2>What to check in spent acid for magnesium</h2>
<ul><li><strong>Iron and manganese.</strong> Both can tint the crystals.</li><li><strong>Organics.</strong> They affect colour, smell and filtration.</li><li><strong>End use.</strong> Agricultural, industrial and higher-purity grades have very different limits. Higher-purity grades usually call for 98% acid of a suitable grade.</li></ul>`,
  },
];

const compliance = `<h2>Rules that apply to spent acid in India</h2>
<p>Spent sulphuric acid can be classed as hazardous waste under the Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016. Units that use it as a raw material generally need authorisation from their State Pollution Control Board. The <a href="https://cpcb.nic.in/" rel="noopener">Central Pollution Control Board</a> (CPCB) publishes operating procedures for specific uses.</p>
<p>Confirm what your unit needs with your State Board before the first load, and share your authorisation status when you enquire.</p>`;

const safety = `<h2>Handling and safety</h2>
<ul><li>Sulphuric acid causes severe burns. Use acid-resistant gloves, a face shield, an apron and boots.</li><li>When diluting, always add acid slowly to water. Never add water to acid.</li><li>Keep an emergency shower and eyewash close to the unloading point.</li><li>Store in tanks made of material rated for the strength you buy. A tank that suits 98% acid may corrode quickly with 75% acid.</li></ul>
<p>This is a summary, not a substitute for the safety data sheet. Ask for the sheet for your product before unloading.</p>`;

const industryNotes = { alum: 'aluminium sulphate for water treatment and paper', 'ferrous-sulphate': 'made by reacting iron with acid', 'single-super-phosphate': 'SSP fertiliser made from rock phosphate', zinc: 'zinc sulphate and zinc processing', magnesium: 'magnesium sulphate and magnesium processing' };

export const pages = [
  {
    path: '/spent-sulphuric-acid-75/', type: 'service', mark: '75%', nav: 'Spent acid 75%', service: 'Sulphuric spent acid 75% bulk supply',
    title: 'Spent Sulphuric Acid 75% Supplier in Kanpur, UP',
    desc: `Bulk supplier of sulphuric spent acid 75% in Kanpur, Uttar Pradesh. Tanker supply for alum, SSP, ferrous sulphate, zinc and magnesium plants. Call ${c.phone}.`,
    h1: 'Sulphuric spent acid 75%, in bulk',
    lead: 'We supply spent sulphuric acid by the tanker to industrial units that use it as a raw material, to specifications agreed with each buyer.',
    body: `<h2>What is spent sulphuric acid?</h2>
<p>Spent sulphuric acid is acid that has already been used once in another industrial process. It still contains useful H<sub>2</sub>SO<sub>4</sub>, so some industries can use it instead of fresh acid. Ours is supplied at 75% strength, which means about 750 kg of H<sub>2</sub>SO<sub>4</sub> in every tonne.</p>
<h2>Supply details</h2>
<div class="scroll"><table><tbody>
<tr><th scope="row">Product</th><td>Sulphuric spent acid, also sold as spent sulphuric acid or spent acid</td></tr>
<tr><th scope="row">Strength</th><td>75% H<sub>2</sub>SO<sub>4</sub>, nominal</td></tr>
<tr><th scope="row">Supply form</th><td>Bulk tanker</td></tr>
<tr><th scope="row">Typical density</th><td>About 1.67 kg per litre at 20°C for pure 75% acid</td></tr>
<tr><th scope="row">Transport class</th><td>UN 1832, sulphuric acid, spent. Class 8 corrosive</td></tr>
<tr><th scope="row">Specification</th><td>Agreed with each buyer before supply</td></tr></tbody></table></div>
<h2>Which industries use it?</h2>
<ul>${industries.map((i) => `<li><a href="/industries/${i.slug}/">${i.name}</a>: ${industryNotes[i.slug]}</li>`).join('')}</ul>
<p>We also consider other industries, based on suitability, quantity, location and commercial terms.</p>
<h2>What to agree before you order</h2>
<p>Spent acid varies with the process it came from. Before the first load, agree the acceptable range for strength, iron, organics, colour and heavy metals, and how each load will be tested. Not sure whether it suits your process? Read <a href="/spent-acid-vs-98-sulphuric-acid/">spent acid 75% or sulphuric acid 98%</a>.</p>${compliance}${safety}`,
  },
  {
    path: '/sulphuric-acid-98/', type: 'service', mark: '98%', conc: true, nav: 'Sulphuric acid 98%', service: 'Sulphuric acid 98% bulk supply',
    title: 'Sulphuric Acid 98% Bulk Supplier in Kanpur, UP',
    desc: `Bulk supplier of concentrated sulphuric acid 98% in Kanpur, Uttar Pradesh. Industrial supply to agreed specifications. Call ${c.phone} for a quote.`,
    h1: 'Sulphuric acid 98%, in bulk',
    lead: 'Concentrated sulphuric acid for industrial use, supplied in bulk to your requirement and an agreed specification.',
    body: `<h2>What is 98% sulphuric acid?</h2>
<p>This is concentrated sulphuric acid, a standard commercial strength. Each tonne holds about 980 kg of H<sub>2</sub>SO<sub>4</sub> and only about 20 kg of water. Compared with 75% acid, you move and store less liquid for the same amount of acid.</p>
<h2>Supply details</h2>
<div class="scroll"><table><tbody>
<tr><th scope="row">Product</th><td>Sulphuric acid, also spelled sulfuric acid (H<sub>2</sub>SO<sub>4</sub>)</td></tr>
<tr><th scope="row">Strength</th><td>98% H<sub>2</sub>SO<sub>4</sub></td></tr>
<tr><th scope="row">Supply form</th><td>Bulk industrial delivery</td></tr>
<tr><th scope="row">Typical density</th><td>About 1.84 kg per litre at 20°C</td></tr>
<tr><th scope="row">CAS number</th><td>7664-93-9</td></tr>
<tr><th scope="row">Transport class</th><td>UN 1830, sulphuric acid. Class 8 corrosive</td></tr>
<tr><th scope="row">Specification</th><td>Agreed with each buyer before supply</td></tr></tbody></table></div>
<h2>When is 98% the right choice?</h2>
<ul><li>Your process is sensitive to iron, organics or colour.</li><li>Your reaction cannot take the extra water in 75% acid.</li><li>Your storage space is limited and you need more acid per tank.</li><li>Your unit is not authorised to use spent acid.</li></ul>
<p>If none of these apply, <a href="/spent-sulphuric-acid-75/">spent acid 75%</a> may suit you. See the <a href="/spent-acid-vs-98-sulphuric-acid/">full comparison</a>.</p>${safety}`,
  },
  {
    path: '/spent-acid-vs-98-sulphuric-acid/', type: 'article', nav: 'Compare 75% and 98%',
    title: 'Spent Sulphuric Acid 75% vs 98%: How to Choose',
    desc: 'Compare spent sulphuric acid 75% with sulphuric acid 98%: strength, water, purity, storage and rules, plus a simple way to compare the true cost per tonne.',
    h1: 'Spent acid 75% or sulphuric acid 98%: which should you buy?',
    lead: 'Choose spent acid when your process tolerates some impurities and extra water. Choose 98% when purity, water balance or storage space matters more.',
    body: `<h2>Side by side</h2>
<div class="scroll"><table class="grades"><thead><tr><td></td><th scope="col">Spent acid 75%</th><th scope="col">Sulphuric acid 98%</th></tr></thead><tbody>
<tr><th scope="row">H<sub>2</sub>SO<sub>4</sub> per tonne</th><td>About 750 kg</td><td>About 980 kg</td></tr>
<tr><th scope="row">Balance per tonne</th><td>About 250 kg, mostly water</td><td>About 20 kg, mostly water</td></tr>
<tr><th scope="row">Purity</th><td>Varies with the source process</td><td>Usually more consistent</td></tr>
<tr><th scope="row">Authorisation</th><td>Usually needed to use spent acid as a raw material</td><td>Spent-acid rules do not apply, but chemical safety rules do</td></tr>
<tr><th scope="row">Best suited to</th><td>Alum, ferrous sulphate, SSP, zinc and magnesium units that can accept it</td><td>Processes sensitive to purity or water</td></tr></tbody></table></div>
<h2>How to compare the real cost</h2>
<p>Price per tonne of liquid is misleading, because the two strengths hold different amounts of acid. Compare price per tonne of actual H<sub>2</sub>SO<sub>4</sub>:</p>
<p class="eq">Delivered price per tonne ÷ strength = cost per tonne of H<sub>2</sub>SO<sub>4</sub></p>
<p>Divide the 75% price by 0.75 and the 98% price by 0.98. Use delivered prices: 75% acid carries more water, so freight costs more per tonne of acid.</p>
<h2>How much 75% acid replaces 98% acid?</h2>
<p>You need about <strong>1.31 tonnes of 75% acid to replace 1 tonne of 98% acid</strong> (98 ÷ 75). A plant using 100 tonnes of 98% acid needs about 131 tonnes of 75% acid for the same H<sub>2</sub>SO<sub>4</sub>. You can work out other quantities with the <a href="/#calculator">acid calculator</a>.</p>
<h2>Check these before switching</h2>
<ul><li><strong>Water balance.</strong> Reduce the water you add, because 75% acid already brings some in.</li><li><strong>Heat.</strong> 98% acid releases more heat when diluted, so reactions that rely on it may run cooler on 75% acid.</li><li><strong>Tank and pipe material.</strong> Carbon steel used for 98% acid is generally unsuitable for 75% acid. Ask your equipment supplier first.</li><li><strong>Trial batch.</strong> Test a small batch and check the finished product before you commit.</li></ul>${compliance}`,
  },
  {
    path: '/about/', type: 'about', nav: 'About',
    title: `About ${c.name}, Kanpur`,
    desc: `${c.name} is a Kanpur proprietorship led by ${c.proprietor}, with ${c.years} years in bulk sulphuric acid and spent acid supply to industrial units.`,
    h1: 'A Kanpur acid supplier built on regular, dependable supply',
    lead: `${c.name} supplies sulphuric spent acid 75% and sulphuric acid 98% to industrial units. ${c.proprietor} runs the business as proprietor.`,
    body: `<h2>What we do</h2>
<p>We have more than 8 years of experience in this trade. Our work covers sourcing, bulk tanker coordination and timely delivery. We supply approximately ${c.monthly} MT per month across both products.</p>
<h2>How we work with buyers</h2>
<p>We start with your quantity, location and product specification, then agree the commercial terms. We take on both regular and bulk requirements, and we aim for long-term relationships built on clear communication.</p>
<h2>Business details</h2>
<div class="scroll"><table><tbody>
<tr><th scope="row">Trade name</th><td>${c.name}</td></tr><tr><th scope="row">Legal name</th><td>${c.proprietor}</td></tr>
<tr><th scope="row">Constitution</th><td>Proprietorship</td></tr><tr><th scope="row">GSTIN</th><td>${c.gstin}</td></tr>
<tr><th scope="row">Address</th><td>${c.address.street}, ${c.address.city}, ${c.address.state} ${c.address.pin}</td></tr></tbody></table></div>`,
  },
];

export const faqs = [
  ['Where do you supply sulphuric acid?', 'We are based in Kanpur and have supplied industrial units elsewhere in Uttar Pradesh. Send us your location and quantity, and we will confirm whether we can deliver.'],
  ['What quantity can you supply?', `Our total supply is approximately ${c.monthly} MT per month across both products. We handle regular as well as bulk requirements.`],
  ['What is the price of spent sulphuric acid?', 'The price depends on quantity, delivery location, specification and terms, and acid prices move with the market. Send your requirement to get a current quote.'],
  ['Can spent acid 75% replace 98% sulphuric acid?', 'In many processes, yes, if they tolerate the extra water and the impurities. You need about 1.31 tonnes of 75% acid for the same H<sub>2</sub>SO<sub>4</sub> as 1 tonne of 98% acid. <a href="/spent-acid-vs-98-sulphuric-acid/">Compare the two</a>.'],
  ['Do I need permission to use spent sulphuric acid?', 'Usually, yes. Units that use spent acid as a raw material generally need authorisation under the Hazardous and Other Wastes Rules, 2016. Check with your State Pollution Control Board.'],
];
