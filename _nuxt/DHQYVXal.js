var i={note:{accent:"2563EB",fill:"EEF3FD"},tip:{accent:"16A34A",fill:"ECF8F0"},important:{accent:"7C3AED",fill:"F5EFFE"},warning:{accent:"D97706",fill:"FCF4EB"},caution:{accent:"DC2626",fill:"FCEEEE"}},t=`
alpha α beta β gamma γ delta δ epsilon ϵ varepsilon ε zeta ζ eta η theta θ vartheta ϑ iota ι kappa κ lambda λ mu μ nu ν xi ξ
pi π varpi ϖ rho ρ varrho ϱ sigma σ varsigma ς tau τ upsilon υ phi ϕ varphi φ chi χ psi ψ omega ω
Gamma Γ Delta Δ Theta Θ Lambda Λ Xi Ξ Pi Π Sigma Σ Upsilon Υ Phi Φ Psi Ψ Omega Ω
pm ± mp ∓ times × div ÷ cdot ⋅ ast ∗ star ⋆ circ ∘ bullet ∙ oplus ⊕ ominus ⊖ otimes ⊗ oslash ⊘ odot ⊙ dagger † ddagger ‡
cap ∩ cup ∪ uplus ⊎ sqcap ⊓ sqcup ⊔ vee ∨ lor ∨ wedge ∧ land ∧ setminus ∖ wr ≀ diamond ⋄ amalg ⨿
leq ≤ le ≤ geq ≥ ge ≥ neq ≠ ne ≠ equiv ≡ sim ∼ simeq ≃ approx ≈ cong ≅ propto ∝ ll ≪ gg ≫ prec ≺ succ ≻ preceq ⪯ succeq ⪰
leqslant ⩽ geqslant ⩾ doteq ≐ asymp ≍ models ⊨ vdash ⊢ dashv ⊣ perp ⟂ parallel ∥ mid ∣ nmid ∤ bowtie ⋈ triangleq ≜ coloneqq ≔
in ∈ notin ∉ ni ∋ subset ⊂ supset ⊃ subseteq ⊆ supseteq ⊇ subsetneq ⊊ supsetneq ⊋ sqsubseteq ⊑ sqsupseteq ⊒
to → rightarrow → leftarrow ← gets ← leftrightarrow ↔ uparrow ↑ downarrow ↓ updownarrow ↕ mapsto ↦ hookrightarrow ↪ hookleftarrow ↩
Rightarrow ⇒ Leftarrow ⇐ Leftrightarrow ⇔ Uparrow ⇑ Downarrow ⇓ longrightarrow ⟶ longleftarrow ⟵ longleftrightarrow ⟷ longmapsto ⟼
implies ⟹ Longrightarrow ⟹ impliedby ⟸ Longleftarrow ⟸ iff ⟺ Longleftrightarrow ⟺ nearrow ↗ searrow ↘ swarrow ↙ nwarrow ↖
rightharpoonup ⇀ rightharpoondown ⇁ leftharpoonup ↼ leftharpoondown ↽ rightleftharpoons ⇌ rightleftarrows ⇄
infty ∞ partial ∂ nabla ∇ forall ∀ exists ∃ nexists ∄ emptyset ∅ varnothing ∅ neg ¬ lnot ¬ top ⊤ bot ⊥ angle ∠ triangle △ square □
aleph ℵ beth ℶ hbar ℏ ell ℓ wp ℘ Re ℜ Im ℑ imath ı jmath ȷ prime ′ backprime ‵ therefore ∴ because ∵ surd √ degree ° checkmark ✓
ldots … dots … cdots ⋯ vdots ⋮ ddots ⋱ flat ♭ natural ♮ sharp ♯ clubsuit ♣ diamondsuit ♢ heartsuit ♡ spadesuit ♠
langle ⟨ rangle ⟩ lfloor ⌊ rfloor ⌋ lceil ⌈ rceil ⌉ Vert ‖ colon :
`,o=new Map,e=new Map,a=t.trim().split(/\s+/);for(let u=0;u<a.length;u+=2)o.set(a[u],a[u+1]),a[u+1]!==":"&&!e.has(a[u+1])&&e.set(a[u+1],a[u]);for(const[u,r]of[["·","cdot"],["∣","mid"],["〈","langle"],["〉","rangle"],["µ","mu"],["ħ","hbar"],["⊥","perp"]])e.set(u,r);var s=new Map(Object.entries({sum:"∑",prod:"∏",coprod:"∐",int:"∫",iint:"∬",iiint:"∭",oint:"∮",bigcup:"⋃",bigcap:"⋂",bigvee:"⋁",bigwedge:"⋀",bigoplus:"⨁",bigotimes:"⨂",bigodot:"⨀"})),l=new Map(Object.entries({hat:"̂",widehat:"̂",tilde:"̃",widetilde:"̃",bar:"̅",vec:"⃗",overrightarrow:"⃗",dot:"̇",ddot:"̈",acute:"́",grave:"̀",check:"̌",breve:"̆"})),n=new Set("sin cos tan cot sec csc sinh cosh tanh coth arcsin arccos arctan log ln lg exp ker dim deg arg hom".split(" ")),p=new Set("lim limsup liminf max min sup inf det gcd Pr".split(" ")),g=new Map([[","," "],[":"," "],[">"," "],[";"," "],[" "," "],["quad"," "],["qquad","  "]]),c={mathbb:{upper:120120,lower:120146,others:{C:"ℂ",H:"ℍ",N:"ℕ",P:"ℙ",Q:"ℚ",R:"ℝ",Z:"ℤ"}},mathcal:{upper:119964,lower:119990,others:{B:"ℬ",E:"ℰ",F:"ℱ",H:"ℋ",I:"ℐ",L:"ℒ",M:"ℳ",R:"ℛ",e:"ℯ",g:"ℊ",o:"ℴ"}},mathfrak:{upper:120068,lower:120094,others:{C:"ℭ",H:"ℌ",Z:"ℨ",I:"ℑ",R:"ℜ"}}};export{l as A,s as B,i as C,n as F,p as L,g as S,o as a,c as b,e as c};
