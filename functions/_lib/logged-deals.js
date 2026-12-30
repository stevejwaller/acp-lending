// Deals logged by hand (worked deals that did not come in through a website form).
// Merged into /deals/api/list alongside the D1 form submissions.
// This repo is public: no borrower contact details, owner names or other private data here.
// Unknown fields are "Pending".

export const LOGGED_DEALS = [
  {
    source: "Request for Information",
    id: "L1",
    created_at: "2026-10-31 18:45:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "19034 Woodglen Dr, Houston, TX 77084",
    property_type: "Single-family",
    product: "Bridge / Fix & Flip",
    owned: "No",
    financing: "Pending",
    purchase: "Pending",
    repairs: "98500",
    arv: "365000",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Pending",
    summary:
      "Barkers Ridge Sec 5; 1-story brick, 1996, 3BR/2BA, 2,631 SF, detached 2-car garage. Owner-occupied. " +
      "As-is RealAVM $342,500; ARV $365,000 (ACP memo 31 Oct 2026, 26 subdivision comps). " +
      "Repair estimate $98,500 (range $58,100-$162,500) from 39 photos via Happen Houston - animal contamination in primary suite/rear room, " +
      "flooring loss, heavy clean-out. Renovation lift only ~$20-25K over as-is; deal depends on purchase price.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L2",
    created_at: "2026-11-03 18:05:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "7606 Miller Glen Ln, Houston, TX 77072",
    property_type: "Single-family",
    product: "Bridge / Fix & Flip",
    owned: "No",
    financing: "Pending",
    purchase: "135000",
    repairs: "132500",
    arv: "250000",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Flip",
    summary:
      "Braewood Glen Sec 4; 2-story, 1978, 3BR/2.5BA, 2,022 SF. Occupied. Asking $135,000. " +
      "ARV $250,000 (ACP memo 3 Nov 2026, 54 size-matched subdivision closed sales, HARMLS). " +
      "Repair estimate $132,500 (range $71,500-$217,500) from all 36 photos, re-reviewed 3 Nov - hoarder clear-out, collapsed upstairs ceiling / likely roof leak, popcorn ceilings, chimney chase. " +
      "ACP offer $55,000, walk-away $76,000 if roof/HVAC/plumbing verified; at asking the flip loses ~$63,000; rental DSCR 1.02.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L3",
    created_at: "2026-11-03 18:15:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "2102 Round Lake Dr, Houston, TX 77077",
    property_type: "Single-family",
    product: "Bridge / Fix & Flip",
    owned: "No",
    financing: "Pending",
    purchase: "235000",
    repairs: "59000",
    arv: "350000",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Flip",
    summary:
      "Southlake (77077); 1-story brick, 1970, 4BR/2BA, 1,790 SF, detached garage. Occupied, livable. Submitted price $235,000 (borrower's prelim term sheet shows $229,000 at $375,000 ARV). " +
      "ACP ARV $350,000 (ACP memo 3 Nov 2026, 26 subdivision closed sales, HARMLS). Repairs $59,000 (range $33,500-$108,500), mainly kitchen. " +
      "ACP offer $203,500, walk-away $220,000; flip loses ~$6,400 at $235,000; rental DSCR 0.90.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L4",
    created_at: "2026-11-03 20:40:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "707 Greens Rd, Houston, TX 77060 (Maison de Ville, 121 units)",
    property_type: "Multifamily (121 units)",
    product: "Multifamily Bridge",
    owned: "No",
    financing: "3654200",
    purchase: "4000000",
    repairs: "1054000",
    arv: "4870000",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Hold / refinance",
    summary:
      "121 units (66 1BR / 55 2BR), 92,425 SF, Greenspoint. 58.7% occupied 9/30/26 (73.6% in April); 16-unit fire building down. " +
      "T-12 NOI $184,923; stabilized NOI ~$414K at 93% (ACP est.), value ~$4.87M at 8.5% cap. Restoration $884K bid + $170K make-ready. " +
      "Bridge request $3,654,200 (72% LTC); cash to close ~$1.58M at $4.0M. ACP offer ~$2.6M, ceiling ~$3.4M. " +
      "Scenario sent 3 Nov to three lenders; sponsor asked for a proof-of-funds letter (conditional pre-qual only). " +
      "13 Nov: a national multifamily lender answered - active on permanent loans in Houston but not lending on value-add projects in the Houston market (declined the bridge).",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L5",
    created_at: "2026-11-03 15:10:00",
    status: "Terminated",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "8-unit multifamily, Wellesley, MA",
    property_type: "Multifamily (8 units)",
    product: "DSCR / Long-Term",
    owned: "No",
    financing: "2550000",
    purchase: "3400000",
    repairs: "Pending",
    arv: "Pending",
    credit: "780",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Hold",
    summary:
      "Broker-submitted purchase. 80% ($2,720,000) interest-only bridge requested. Rents ~$12,400/mo with 2 of 8 vacant; market ~$20,000/mo. " +
      "Lender quote 3 Nov: 75% ($2,550,000), 30-year fixed at 9.79%, DSCR works as-is, 5-yr prepay buy-down to 1 yr; second lien to 90% CLTV possible from another source. " +
      "13 Nov 2026: broker reported the seller will not carry the $170K second and the borrower will not increase his down payment - file closed (broker will reach out if anything changes).",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L6",
    created_at: "2026-11-03 15:20:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "Ground-up 6BR/3BA co-living SFR, San Antonio, TX 78201 (lot Pending)",
    property_type: "Single-family (new construction)",
    product: "Ground-Up Construction",
    owned: "Pending",
    financing: "195000",
    purchase: "Pending",
    repairs: "Pending",
    arv: "Pending",
    credit: "740",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Hold (co-living)",
    summary:
      "1,430 SF 6-bed/3-bath workforce co-living home (PadSplit/Alcove model), first-time builder. " +
      "Construction lenders will do the build (one at 75% LTC) but two lenders declined the co-living/SRO long-term exit; no long-term takeout identified yet. " +
      "Awaiting lot, budget, GC and liquidity.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L7",
    created_at: "2026-11-02 14:05:00",
    status: "Terminated",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "14614 E 9 Mile Rd, Eastpointe, MI",
    property_type: "Commercial (office/shop)",
    product: "Commercial Real Estate",
    owned: "Yes",
    financing: "214440",
    purchase: "Pending",
    repairs: "Pending",
    arv: "350000",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Refinance (land contract payoff)",
    summary:
      "Broker file. 1957 office/shop building, ~4,670 SF on 0.34 ac. Refinance of a 2020 land contract (payoff ~$153,000); request ~$214,440 with some cash out. " +
      "Est. value $350,000+ (no appraisal). Leased to the owner's business at $2,200/mo; third-party tenant ready at $4,500/mo. " +
      "3 Nov: tenant's equipment use in the rear raised as a possible environmental issue - being confirmed. 11 Nov 2026: file closed (dead).",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L8",
    created_at: "2026-11-03 16:17:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "Tulsa, OK area (address Pending)",
    property_type: "Single-family (fire rebuild)",
    product: "Construction completion",
    owned: "Yes",
    financing: "250000",
    purchase: "Pending",
    repairs: "Pending",
    arv: "Pending",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Refinance (takeout letter in hand)",
    summary:
      "Residential rebuild after a fire, funded by insurance proceeds and cash; needs ~$250,000 to finish (about 25% LTV). " +
      "Long-term takeout letter already issued. Lender referral requested 3 Nov.",
    signature: "",
  },
  {
    source: "Broker referral",
    id: "L9",
    created_at: "2026-11-09 13:30:00",
    status: "Terminated",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "185 S Morris St, Dover, NJ 07801",
    property_type: "Commercial - automotive repair shop (owner-user)",
    product: "Commercial acquisition (non-SBA requested)",
    owned: "No",
    financing: "562500",
    purchase: "750000",
    repairs: "Minor cosmetic only",
    arv: "Pending",
    credit: "810",
    liquidity: "150000",
    closing: "Pending",
    exit_strategy: "Long-term hold, owner-operated",
    summary:
      "Referred for soft terms 9 Nov 2026; not under contract. 75% LTV requested ($562,500), higher if possible. " +
      "Taxes $12,958/yr, insurance $5,000/yr, shop gross revenue $10,948/mo (expenses Pending). " +
      "Est. cash to close ~$218K at 75% vs ~$150K liquid now; ~$300K more expected from a condo sale. " +
      "No documented operating history. Routing: owner-user commercial, stabilized; SBA 504/7(a) would reach 90% if borrower reconsiders SBA. " +
      "Value risk (public record): last sold 12 Dec 2024 for $320,000; 2025 assessment $371,300; built 1945. Loan sizes off the lower of price or appraisal - " +
      "if it appraises near $450K, 75% = $337,500 and cash to close at $750K jumps to ~$432K. Working offer $430K (what $150K liquid covers at 75% with 6 mo reserves); ceiling = appraised value. " +
      "Need seller P&L/returns, real estate vs business allocation, building SF, Phase I. " +
      "16 Nov: a commercial bridge lender says it can help on this one - best pricing on full documentation, but it can go bank statement. " +
      "25 Nov: Terminated - Steve confirmed the deal is dead.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L10",
    created_at: "2026-11-10 08:45:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "3917 W Belle Pl, St. Louis, MO 63108",
    property_type: "Residential - conversion to 4-unit rental (6,600 SF)",
    product: "Fix & Hold (rehab bridge, then DSCR refinance)",
    owned: "No",
    financing: "382500",
    purchase: "75000",
    repairs: "350000",
    arv: "700000",
    credit: "750",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Convert to 4 units, lease up, refinance into long-term DSCR and hold",
    summary:
      "Received 10 Nov 2026. Borrower's numbers: purchase $75,000, rehab $350,000 (cost $425,000), ARV $700,000 ($106/SF on 6,600 SF). " +
      "Baseline sizing: lower of 90% of cost ($382,500) and 75% of ARV ($525,000) = $382,500 (55% loan-to-ARV). " +
      "Est. closing costs ~$21.4K; est. cash at purchase ~$64K (10% of cost + closing costs); est. liquidity most lenders want ~$200K (incl. 1/3 of rehab). " +
      "Hurdles: no completed fix & holds of his own (general contractor on client projects); rehab is 4.7x purchase, heavy for a first-time file. " +
      "Pending: verified liquidity, entity, itemized scope, market rents for the 4 units, ARV comps, timeline. " +
      "Shopped 10 Nov 2026: a national fix-and-flip / DSCR lender (scenario on its no-experience flip program). Answer 12 Nov: rehab size is the issue - no heavy rehab for a borrower with no completed projects of his own. " +
      "Paths: document 3+ comparable GC projects (contracts, permits, GC license) for its experienced tier, or add an experienced guarantor; St. Louis carries 680+ FICO and 3+ projects on one program. " +
      "Leverage if experience qualifies: 85-90% of cost ($361,250-$382,500), capped at 70-75% of ARV; requested $417,500 (~98% of cost) is too high. Borrower brings ~$42,500-$63,750 plus closing; liquidity 6 months of payments + 10% of financed rehab (~$35K). " +
      "Takeout: same lender's 2-4 unit DSCR refi, no landlord experience, to 75% (~$525K at $700K value), 1.00-1.05x DSCR minimum. " +
      "Next: collect GC track record, rehab budget/scope and 4-unit zoning confirmation, purchase contract, projected rents per unit, 2 months bank statements, entity docs; reply to lender.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L11",
    created_at: "2026-11-04 12:00:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "1117 1st St, Rosenberg, TX",
    property_type: "Commercial - church and charter-school campus (special purpose)",
    product: "Commercial cash-out refinance",
    owned: "Yes",
    financing: "3711000",
    purchase: "2750000",
    repairs: "897000",
    arv: "5307762",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Long-term hold",
    summary:
      "~44,500 SF on 2.85 ac, two tenants: 10-yr charter-school lease $456K/yr (rent starts Dec) + 5-yr church lease $180K/yr. Bought Mar 2026 for $2.75M, ~$897K renovation nearly done. " +
      "Request $3.711M (69.9% of $5.31M county value; ~102% of cost; 8 months seasoning). Coverage 1.30x-1.76x at an illustrative 8% / 25-yr. " +
      "Shopped: a non-bank commercial lender declined 5 Nov (special purpose); a bridge lender declined (no churches); a private lender declined; a bridge fund indicated 12-13%; a Christian credit union is reviewing (1% fee accepted); package sent 9 Nov to eight church/charter-school lenders and two private lenders. " +
      "Open: appraisal (Mar 2026), full Phase II, scope/budget, loan statement, guarantor statements.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L12",
    created_at: "2026-11-09 11:00:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "Teas Ridge Business Park, Conroe, TX",
    property_type: "Commercial - 10-building park (retail, car wash, office/flex)",
    product: "Commercial refinance + construction",
    owned: "Yes",
    financing: "21730492",
    purchase: "Pending",
    repairs: "6000000",
    arv: "27270000",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Refinance out of bankruptcy (court approval needed)",
    summary:
      "Seven built buildings carry $15,730,492 of debt; three office/flex buildings planned at ~$2M each. Stabilized NOI $1,909,241 = $27.27M at a 7% cap (three appraisals within ~1%); debt 57.7% of value. " +
      "1.25x DSCR on 30-yr supports ~$19.1M at 7%, $17.3M at 8%, $15.8M at 9%. Car wash is 22% of NOI with no appraisal. " +
      "Shopped: a Houston private bridge lender declined 10-11 Nov; a Texas bridge lender declined (size); a national private lender declined (no construction); commercial funding source reviewing. " +
      "13 Nov: a $3MM+ commercial bridge lender sized the file at about $16MM - well short of the ask. At $16MM: ~59% of the 7% cap value, ~11.9% debt yield; " +
      "$269,508 above current debt before arrears, so the borrower would need roughly $0.5-0.7M plus arrears to cover closing costs. " +
      "13 Nov: ACP proposed the $16MM on the seven income-producing buildings only (pads excluded from the lien, construction financed separately later) and asked what drives the sizing, " +
      "whether a subordinate note from the existing lender and partial release prices are allowed, and for indicative terms. " +
      "16 Nov: a commercial bridge lender would size on the as-is value of the land only, 50% max LTV. " +
      "Next: lender answer; payoff letter with arrears, bankruptcy status, car wash appraisal or operating statements.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L13",
    created_at: "2026-11-10 11:00:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "Hagerstown, IN (address Pending)",
    property_type: "Mixed-use - owner-user restaurant + apartment",
    product: "Owner-user commercial cash-out refinance",
    owned: "Yes",
    financing: "340000",
    purchase: "Pending",
    repairs: "Pending",
    arv: "Pending",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Long-term hold, owner-operated",
    summary:
      "~$340K request incl. ~$250K of business debt to refinance; 10-year operating history in the building; requested leverage ~85%. " +
      "An investor-only lender declined 11 Nov (owner-user, mixed-use, rural market, credit and leverage). With a non-bank commercial lender's owner-user program (conventional and SBA); borrower documents sent 11 Nov. " +
      "12 Nov conventional terms presented: up to 65% of appraised value (~$260K at $400K est.), 30-yr fixed at 5-yr Treasury + 5.00% (~9.73%), fully amortizing, 5-yr step-down prepay, 1.15x DSCR; SBA not available (business occupies under 51% of the building). " +
      "13 Nov: the lender will not start until the borrower's IRS back taxes (business and personal) are on an installment agreement with payments current; it cannot fund enough to pay the taxes in full. " +
      "16 Nov: a commercial bridge lender would go to 70% max LTV on this one. " +
      "Next: borrower to set up the IRS payment plan; 2026 YTD balance sheet and mortgage statement still due.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L14",
    created_at: "2026-11-10 21:16:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "100 Stiles St, Houston, TX",
    property_type: "Single-family",
    product: "Bridge / Fix & Flip",
    owned: "No",
    financing: "198900",
    purchase: "146000",
    repairs: "75000",
    arv: "315000",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Flip",
    summary:
      "Oak Lawn subdivision; ACP ARV $315,000 ($238/SF) from every closed subdivision sale back to 2016 (submitted $330,000). Loan ~$198,900 (90% of cost); est. flip profit ~$45,700. " +
      "ACP max price $161,000; submitted $146,000 is inside it. Square footage to confirm (1,322 SF listed vs 2,278 SF incl. basement on county record). Review sent 10 Nov; no lender yet - broker agreement first.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L15",
    created_at: "2026-11-10 21:16:30",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "4913 Elysian St, Houston, TX",
    property_type: "Single-family",
    product: "Bridge / Fix & Flip",
    owned: "No",
    financing: "198900",
    purchase: "146000",
    repairs: "75000",
    arv: "272500",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Flip",
    summary:
      "Ryon subdivision; ACP ARV $272,500 ($233/SF) from 56 closed sales since 2023, assuming a second bath and central air (submitted $330K-$350K not supported). " +
      "At $146,000 + $75,000 repairs est. flip profit only ~$6,400. ACP max price $129,000 (~$25K profit). Listing shows Pending at $185,000 - contract price to confirm. Review sent 10 Nov; no lender yet.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L16",
    created_at: "2026-11-10 18:38:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "1923 Tallulah Ln, Houston, TX 77077",
    property_type: "Single-family",
    product: "Bridge / Fix & Flip",
    owned: "Pending",
    financing: "Pending",
    purchase: "Pending",
    repairs: "Pending",
    arv: "Pending",
    credit: "Pending",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Pending",
    summary:
      "ACP review and updated review sent 10 Nov 2026; financing sized conservatively pending credit, experience and liquidity. No lender yet.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L17",
    created_at: "2026-11-07 20:02:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "2317 Prince St, Georgetown, SC 29440",
    property_type: "Assisted living facility (22 beds)",
    product: "Commercial purchase",
    owned: "No",
    financing: "680000",
    purchase: "850000",
    repairs: "Pending",
    arv: "1080000",
    credit: "590-600",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Long-term hold, owner-operated",
    summary:
      "22-bed licensed ALF, fully occupied; one single-story building, built 2000, ~7,050 SF on 0.48 ac. Purchase $850,000 (signed contract) incl. real estate and operating business; 2026 appraisal $1,080,000. " +
      "Requested $680,000 first lien (80% of price) + $170,000 seller carry, no cash in. ACP quote 7 and 12 Nov: $637,500 first (75%) + up to $127,500 seller second (90% CLTV); borrower brings ~$85,000 + closing, ~$119,200 total cash to close. " +
      "Shopped: national investor lender - 75% / 90% CLTV works at 590-600 FICO, in prescreen 12 Nov. Declined 12 Nov: a Texas-only private lender (out of footprint); a private lender (credit plus no real equity); a commercial lender (more than 25 miles from the nearest MSA, low population). Two private lenders, no answer yet. " +
      "Next: prescreen result; borrower to pick a cash-to-close option and send details on his other facility.",
    signature: "",
  },
  {
    source: "Broker referral",
    id: "L18",
    created_at: "2026-11-12 15:32:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "7700 Old Wake Forest Rd, Raleigh, NC",
    property_type: "Vacant former department-store anchor (retail, ~83,000 SF)",
    product: "Commercial bridge (12 months)",
    owned: "No",
    financing: "3010000",
    purchase: "4300000",
    repairs: "Pending",
    arv: "Pending",
    credit: "780",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Pending",
    summary:
      "Referred 12 Nov 2026 by a private lender contact. Auction purchase of a closed department-store anchor at a regional mall, currently vacant; $4,300,000 price (unsigned PSA), referrer says comps support higher value. " +
      "Requested 70% LTV = $3,010,000, 12-month bridge, 780 FICO. Only approved fit: a $3MM+ commercial bridge lender (retail, acquisition/lease-up, to 75% LTV) - loan barely clears its $3.0MM minimum. Stabilized-only and residential outlets do not fit (vacant retail). " +
      "12 Nov: ACP told the referrer it is considering - concern that the vacant box and anchor closures at the center may make a firm value hard to support. Shopped 12 Nov (inquiry only, no package): a $3MM+ commercial bridge lender and a national private commercial bridge lender. " +
      "13 Nov answers: the $3MM+ commercial bridge lender declined - loan size too small for its program; the national private commercial lender will consider it at a maximum of 50% LTV on as-is value in present condition and can close quickly. " +
      "16 Nov: a commercial bridge lender said possibly, but the owner would have to be extremely strong given the asset class and vacancy. " +
      "Next: confirm with the referrer whether 50% of as-is works; if so, get PSA, auction closing date, sponsor experience/liquidity, business plan and capex.",
    signature: "",
  },
  {
    source: "Broker referral",
    id: "L19",
    created_at: "2026-11-12 10:41:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "3718 Pleasanton Rd, San Antonio, TX 78221",
    property_type: "Multifamily - 16 units, 2 buildings on one parcel (possible bar/hospitality component - Pending)",
    product: "Bridge cash-out refinance with rehab capital",
    owned: "Yes",
    financing: "1387500",
    purchase: "Pending",
    repairs: "262500",
    arv: "2140000",
    credit: "709",
    liquidity: "45500",
    closing: "Pending",
    exit_strategy: "Pending",
    summary:
      "Received 12 Nov 2026 from a commercial broker/capital shop. As submitted: 1st lien payoff $1,125,000; rehab $262,500; ARV $2,140,000; ask 65% LTV. Implied loan ~$1,387,500 (payoff + rehab) = 64.8% of ARV. As-is value Pending. " +
      "Broker also asked whether a liquor license and FF&E can count as collateral - use (pure multifamily vs mixed-use/hospitality) to be confirmed. " +
      "Routing: no approved outlet fits - $3MM+ commercial bridge minimum too high, stabilized-only lender is a takeout candidate after rehab, residential 5-10 unit programs cap below 16 units. Best fit is a non-program commercial funding source (terms not on file). " +
      "12 Nov: ACP replied asking for as-is value/appraisal and purchase date/price, rent roll, T-12 and occupancy, rehab scope, sponsor credit/experience/liquidity, current lender and maturity. " +
      "13 Nov: asked a national multifamily lender (no value-add in Houston) whether it will look at a San Antonio value-add file - answered 16 Nov (below). " +
      "16 Nov package received from the broker: no appraisal - pro forma value $2,140,000; renovation = appliances and parking (scope of work received); 2 buildings on one parcel, one vacant while under renovation, total occupancy 50%; rent roll, month-by-month P&L and sponsor track record/REO received; sponsor FICO 709, cash on hand $45,500; current lender a regional bank, loan matures 29 Nov 2027. " +
      "Broker is not an owner; broker fee expectation 3% origination + $1,995 processing + 1% YSP - fee agreement to be signed before the file goes out. " +
      "16 Nov lender feedback: a commercial bridge lender - 65% max of AS-IS value only (no ARV lending); a national multifamily lender - minimum $500K loan / 700 FICO, called it difficult but will review (package sent 16 Nov); a non-bank CRE lender - package sent 16 Nov, awaiting answer. " +
      "Math: at 65% of as-is, the $1,387,500 request needs an as-is value of about $2,135,000, and the $1,125,000 payoff alone needs about $1,731,000 - unlikely at 50% occupancy with no appraisal. " +
      "Next: get an as-is value (BOV or appraisal); expect the loan to size to payoff only or less, with rehab funded by the sponsor or a holdback.",
    signature: "",
  },
  {
    source: "Worked deal",
    id: "L20",
    created_at: "2026-11-26 11:21:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "4649 South Dr W, Fort Worth, TX 76132",
    property_type: "Single-family",
    product: "DSCR or other long-term rate and term refinance (no cash out)",
    owned: "Yes",
    financing: "219700",
    purchase: "Pending",
    repairs: "Pending",
    arv: "Pending",
    credit: "778",
    liquidity: "Pending",
    closing: "Pending",
    exit_strategy: "Long-term hold (rental)",
    summary:
      "Inbound from a Facebook investor group 26 Nov 2026. Borrower bought in Sep 2025 to flip, now keeping as a rental; wants to pay off a $219,700 private-money loan with a 30-year loan, $0 to close and a lower payment. " +
      "As reported by the borrower (not verified): 778 FICO; one other rental held since 2024; possible tenant at up to $2,200/mo (ACP market rent est. ~$1,900); value $265K-$278K; appraisal $248,000 (9 Dec), appeal toward $265,000. " +
      "House listed for sale at $239,000 - list price caps the lendable value; payoff = ~92% of $239K. " +
      "30 Nov: a DSCR lender termed $191,200 (80% of $239K), ~$32,160 cash to close, and will not lend if listed in the last 30 days. 1 Dec: another DSCR lender said nothing works without the borrower bringing cash. " +
      "9 Dec: scenario re-sent to seven DSCR lenders (all figures flagged unverified) asking for creative structures (higher advance, second lien, bridge to long-term). Borrower asked about other collateral, free-and-clear property for a HELOC, listing status, appraisal and lease. " +
      "Next: lender answers; borrower answers.",
    signature: "",
  },
  {
    source: "Broker referral",
    id: "L21",
    created_at: "2026-12-29 18:51:00",
    status: "Active",
    borrower: "Pending",
    email: "Pending",
    phone: "Pending",
    entity: "Pending",
    property: "5051 Bravo Rd, Midlothian, TX 76065",
    property_type: "Single-family (new construction)",
    product: "Ground-up construction",
    owned: "No",
    financing: "Pending",
    purchase: "125000",
    repairs: "500000",
    arv: "850000",
    credit: "On private record",
    liquidity: "On private record",
    closing: "Pending",
    exit_strategy: "Pending",
    summary:
      "Ground-up single-family build sent by an outside broker 29 Dec 2026. Lot $125,000, construction $500,000 (the repairs figure), total cost $625,000, estimated completed value $850,000 (broker's figure, not comped). " +
      "First-time builder with a signed general contractor; not owner-occupied. " +
      "30 Dec: sample quote with two options, fee agreement and borrower/guarantor acknowledgment sent to the broker. " +
      "Next: signed agreements, borrower information, contractor's completion guarantee.",
    signature: "",
  },
];

// Lender-response notes for deals that live as D1 form rows (keyed "<source>-<id>").
// Appended to that row's summary on /deals. Same public-repo rules: no names, no lender names.
export const DEAL_UPDATES = {
  "Request for Information-22": // 215 Bay Colony Cir, La Porte, TX
    "Lender update 13 Nov 2026 - as submitted: purchase $140,000 (amended contract), rehab $95,000, ARV $380,000 (Oct appraisal; a 2 Nov appraisal came in at $338,000), request ~$221,000; borrower FICO 666 (soft pull). " +
    "A DSCR/fix-and-flip marketplace lender's note buyer approved an exception: $112,000 initial (80% of purchase) + $95,000 rehab holdback, 9.75%, 6-month interest reserve; at 680 FICO it goes to 85% and may drop the reserve. " +
    "Underwriter wants proof of rehab work behind the track record; broker fee structure to confirm. " +
    "A fix-and-flip lender sent updated terms after the appraisal dispute (13 Nov) and is still waiting on its feasibility study before final approval. " +
    "Seller is pressing to close. Next: borrower decision on the exception terms; feasibility result.",
  "Request for Information-23": // 2112 & 2116 N Trenton Ave, Tulsa, OK
    "Lender update 13 Nov 2026: national DSCR lender with the loan in process - appraisal came in at $425,000 (prior appraisal $592,000); reconsideration of value submitted 12 Nov. " +
    "Backups: a national DSCR lender (7 Nov) caps LTV at 70% with vacant units, quoted three options (two under 1.00 DSCR), 15-day close on a full file - asked 12 Nov about using an existing appraisal; " +
    "an investor-only DSCR lender issued a 75% LTV / 7.75% term sheet 12 Nov - both appraisals sent 13 Nov; a DSCR marketplace lender is reviewing and asked about the two-lot structure (docs sent 13 Nov); " +
    "a capital-source referral firm passed 13 Nov (loan size, collateral, closing timeline). Next: ROV result; terms at $425K sent to the referring broker 12 Nov.",
};
