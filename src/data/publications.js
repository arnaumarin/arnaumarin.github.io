// Publications.
//   `selected: true`  → shown under the "Selected" tab (the featured set with thumbnails)
//   `cats`            → drives the category filters (a paper can belong to several)
// Tag / category types: neuro · dl · genomics · ai4sci
// Papers under review are listed as "Preprint, <venue>".

export const categories = [
  { key: 'selected', label: 'Selected' },
  { key: 'neuro', label: 'Neuroscience' },
  { key: 'dl', label: 'DL & Interp.' },
  { key: 'genomics', label: 'Genomics' },
  { key: 'ai4sci', label: 'AI for Discovery' },
]

export default [
  // ── DL & Interpretability / AI safety ───────────────────────────
  {
    selected: true,
    title: 'On the geometry of hierarchy: an empirical study in vision and language transformers.',
    thumb: '/images/pub/hierarchy.png',
    pubTags: [{ label: 'ICLR 2027', type: 'conference' }],
    authorsHtml: '<strong>A. Marin-Llobet</strong>, T. Fel, M.J. Tarr, D.E. Ba.',
    venueHtml: '<em>International Conference on Learning Representations (ICLR)</em>, 2027.',
    tags: [{ label: 'DL & Interp.', type: 'dl' }],
    cats: ['dl'],
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2612.36231' },
      { label: 'Project website', href: 'https://arnaumarin.github.io/hierarchy/' },
    ],
    bibtex: `@inproceedings{marinllobet2027hierarchy,
  title     = {On the Geometry of Hierarchy: An Empirical Study in Vision and Language Transformers},
  author    = {Marin-Llobet, Arnau and Fel, Thomas and Tarr, Michael J. and Ba, Demba E.},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027},
  url       = {https://arxiv.org/abs/2612.36231}
}`,
    tldrHtml: `Across vision, language, and vision–language transformers, semantic hierarchies emerge
               naturally as nested linear subspaces, while the training objective shapes how much of
               that hierarchy stays readable at the output.`,
  },
  {
    selected: true,
    title: 'Individual parameters in weight-sparse transformers appear interpretable.',
    thumb: '/images/pub/weight-sparse.png',
    pubTags: [{ label: 'NeurIPS 2026', type: 'conference' }],
    authorsHtml: '<strong>A. Marin-Llobet</strong> and S. Heimersheim.',
    venueHtml: '<em>Advances in Neural Information Processing Systems (NeurIPS)</em>, 2026.',
    tags: [{ label: 'DL & Interp.', type: 'dl' }],
    cats: ['dl'],
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2607.02964' },
      { label: 'Project website', href: 'https://weightpedia.org/' },
    ],
    bibtex: `@inproceedings{marinllobet2026weightsparse,
  title     = {Individual Parameters in Weight-Sparse Transformers Appear Interpretable},
  author    = {Marin-Llobet, Arnau and Heimersheim, Stefan},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  url       = {https://arxiv.org/abs/2607.02964}
}`,
    tldrHtml: `An empirical study showing that individual parameters of weight-sparse transformers
               appear directly interpretable.`,
  },
  {
    selected: true,
    title: 'Vision-language models suppress female representations under ambiguous input.',
    pubTags: [{ label: 'EMNLP 2026 Main', type: 'conference' }, { label: 'Oral · CVPR HOW Workshop', type: 'award' }],
    authorsHtml: '<strong>A. Marin-Llobet</strong>, S. Henniger, M.R. Banaji.',
    venueHtml: '<em>Conference on Empirical Methods in Natural Language Processing (EMNLP)</em>, Main Conference, 2026.',
    thumb: '/images/pub/vlm-bias.png',
    tags: [{ label: 'DL & Interp.', type: 'dl' }],
    cats: ['dl'],
    links: [
      { label: 'Paper', href: 'https://aclanthology.org/2026.emnlp-main.1747/' },
      { label: 'X thread', href: 'https://x.com/Arnauya/status/2090712173307969952' },
    ],
    bibtex: `@inproceedings{marinllobet2026vlmbias,
  title     = {Vision-Language Models Suppress Female Representations Under Ambiguous Input},
  author    = {Marin-Llobet, Arnau and Henniger, Simon and Banaji, Mahzarin R.},
  booktitle = {Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP)},
  year      = {2026},
  url       = {https://aclanthology.org/2026.emnlp-main.1747/}
}`,
    tldrHtml: `On gender-ambiguous images, aligned VLMs collapse to “male” even for female-stereotyped
               occupations; our zero-shot LALS metric shows the internal representations and the outputs
               tell different stories.`,
  },
  {
    selected: true,
    title: 'Automated Interpretability and Feature Discovery in Language Models with Agents (interpAgent).',
    pubTags: [{ label: 'Preprint', type: 'venue' }],
    authorsHtml: '<strong>A. Marin-Llobet</strong> and J. Ferrando.',
    venueHtml: 'Preprint, 2026.',
    thumb: '/images/pub/interpagent.png',
    tags: [{ label: 'DL & Interp.', type: 'dl' }, { label: 'AI for Discovery', type: 'ai4sci' }],
    cats: ['dl', 'ai4sci'],
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2605.01555' },
      { label: 'GitHub', href: 'https://github.com/arnaumarin/InterpAgent' },
    ],
    bibtex: `@article{marinllobet2026interpagent,
  title   = {Automated Interpretability and Feature Discovery in Language Models with Agents},
  author  = {Marin-Llobet, Arnau and Ferrando, Javier},
  journal = {arXiv preprint arXiv:2605.01555},
  year    = {2026},
  url     = {https://arxiv.org/abs/2605.01555}
}`,
    tldrHtml: `Two cooperating agents — a FeatureFinder and a FeatureExplainer — autonomously discover
               features in LLMs (SAEs and other latents), then generate, stress-test, and rank
               explanations for them.`,
  },
  {
    title: 'Hopfield-enhanced DNNs for artifact-resilient brain state decoding.',
    authorsHtml: '<strong>A. Marin-Llobet</strong> et al.',
    venueHtml: '<em>NeurIPS Workshop on Associative Memory &amp; Hopfield Networks</em>, 2023.',
    thumb: '/images/pub/hopfield_neuripsworkshop.png',
    tags: [{ label: 'DL & Interp.', type: 'dl' }, { label: 'Neuroscience', type: 'neuro' }],
    cats: ['dl', 'neuro'],
    links: [{ label: 'Paper', href: 'https://arxiv.org/abs/2311.03421' }],
    tldrHtml: `Pairing a Hopfield associative-memory module with a CNN to decode brain states from neural
               recordings — the memory layer cleans up corrupted inputs, keeping decoding robust under
               heavy artifacts.`,
  },

  // ── AI Agents for Automated Scientific Discovery ────────────────
  {
    selected: true,
    title: 'SpikeAgent: automated curation of neural recordings with reasoning-enabled LLM agents.',
    pubTags: [{ label: 'Nature Neuroscience', type: 'journal' }],
    authorsHtml: 'Z. Lin* and <strong>A. Marin-Llobet</strong>* et al.',
    venueHtml: '<em>Nature Neuroscience</em>.',
    thumb: '/images/pub/spikeagent.png',
    tags: [{ label: 'Neuroscience', type: 'neuro' }, { label: 'AI for Discovery', type: 'ai4sci' }],
    cats: ['neuro', 'ai4sci'],
    links: [
      { label: 'Paper', href: 'https://www.biorxiv.org/content/10.1101/2025.02.11.637754v1' },
      { label: 'Project website', href: 'https://arnaumarin.github.io/spikeagent/' },
      { label: 'GitHub', href: 'https://github.com/spikeagent/spikeagent' },
    ],
    bibtex: `@article{lin2026spikeagent,
  title   = {SpikeAgent: Automated Curation of Neural Recordings with Reasoning-Enabled LLM Agents},
  author  = {Lin, Zuwan and Marin-Llobet, Arnau and Baek, Jongmin and He, Yichun and Lee, Jaeyong and Wang, Wenbo and Zhang, Xinhe and Lee, Ariel J. and Liang, Ningyue and Du, Jin and Ding, Jie and Li, Na and Liu, Jia},
  journal = {Nature Neuroscience},
  year    = {2026},
  url     = {https://www.biorxiv.org/content/10.1101/2025.02.11.637754v1}
}`,
    tldrHtml: `A multimodal LLM agent that automates the full spike-sorting workflow — preprocessing,
               sorting, and visual curation — with step-by-step reasoning a human can audit.`,
  },
  {
    selected: true,
    title: 'Can neurons speak? Semantic narration of vision at single-cell resolution.',
    thumb: '/images/pub/neurrator.png',
    authorsHtml: '<strong>A. Marin-Llobet</strong>, R. Hakim, S. Matias, V.N. Murthy, N. Li, D. Ba.',
    venueHtml: 'Preprint, 2026.',
    pubTags: [{ label: 'Preprint', type: 'venue' }],
    tags: [{ label: 'Neuroscience', type: 'neuro' }, { label: 'DL & Interp.', type: 'dl' }],
    cats: ['neuro', 'dl'],
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2606.18667' },
      { label: 'GitHub', href: 'https://github.com/arnaumarin/neurrator' },
      { label: 'X thread', href: 'https://x.com/Arnauya/status/2067476793762947422' },
    ],
    bibtex: `@article{marinllobet2026neurrator,
  title   = {Can Neurons Speak? Semantic Narration of Vision at Single-Cell Resolution},
  author  = {Marin-Llobet, Arnau and Hakim, Richard and Matias, Sara and Murthy, Venkatesh N. and Li, Na and Ba, Demba},
  journal = {arXiv preprint arXiv:2606.18667},
  year    = {2026},
  url     = {https://arxiv.org/abs/2606.18667}
}`,
    tldrHtml: `We take mechanistic interpretability out of language models and point it at real brains,
               decoding spike trains from single neurons in mouse visual cortex into plain-language
               narration of the viewed scene.`,
  },
  {
    title: 'An AI agent for cell-type specific interpretable brain-computer interfaces.',
    pubTags: [{ label: 'Preprint', type: 'venue' }],
    authorsHtml: '<strong>A. Marin-Llobet</strong>, Z. Lin, J. Baek et al.',
    venueHtml: 'Preprint, <em>bioRxiv</em>, 2025.',
    thumb: '/images/pub/cellagent.png',
    tags: [{ label: 'Neuroscience', type: 'neuro' }, { label: 'AI for Discovery', type: 'ai4sci' }],
    cats: ['neuro', 'ai4sci'],
    links: [{ label: 'Paper', href: 'https://www.biorxiv.org/content/10.1101/2025.09.11.675660v1' }],
    tldrHtml: `An AI agent that turns in vivo recordings into cell-type-specific BCIs: it infers the cell
               type behind each spike and validates its calls against spatial brain atlases and the
               literature.`,
  },

  // ── Computational Neuroscience ──────────────────────────────────
  {
    title: 'Wireless recording with ultrathin brain interfaces.',
    authorsHtml: '<strong>A. Marin-Llobet</strong> et al.',
    venueHtml: '<em>Nature Electronics</em>, 8:1144–1145, 2025.',
    thumb: '/images/pub/wireless-bci.png',
    tags: [{ label: 'Neuroscience', type: 'neuro' }],
    cats: ['neuro'],
    links: [{ label: 'Paper', href: 'https://www.nature.com/articles/s41928-025-01510-2' }],
    tldrHtml: `Commentary on ultrathin, wireless brain implants that stream high-bandwidth neural data
               without cables — and what it will take to make them chronic and clinical.`,
  },
  {
    title: 'Realigning representational drift in mouse visual cortex.',
    authorsHtml: 'H. Shen*, S. Zhao*, <strong>A. Marin-Llobet</strong>* et al.',
    venueHtml: '<em>Nature Biomedical Engineering</em>, in press, 2026.',
    tags: [{ label: 'Neuroscience', type: 'neuro' }],
    cats: ['neuro'],
    links: [],
    tldrHtml: `Single-neuron tuning in visual cortex drifts over days; we realign these shifting
               representations so that decoders trained once stay accurate across long recording sessions.`,
  },
  {
    selected: true,
    title: 'Neural models for detection and classification of brain states and transitions.',
    pubTags: [{ label: 'Communications Biology', type: 'journal' }],
    authorsHtml: '<strong>A. Marin-Llobet</strong>*, A. Manasanch* et al.',
    venueHtml: '<em>Communications Biology</em>, 8(1):599, 2025.',
    thumb: '/images/pub/lfp-deepstates.png',
    tags: [{ label: 'Neuroscience', type: 'neuro' }],
    cats: ['neuro'],
    links: [
      { label: 'Paper', href: 'https://www.nature.com/articles/s42003-025-07991-3' },
      { label: 'GitHub', href: 'https://github.com/arnaumarin/LFPDeepStates' },
    ],
    bibtex: `@article{marinllobet2025brainstates,
  title   = {Neural Models for Detection and Classification of Brain States and Transitions},
  author  = {Marin-Llobet, Arnau and Manasanch, Arnau and Dalla Porta, Leonardo and Torao-Angosto, Melody and Sanchez-Vives, Maria V.},
  journal = {Communications Biology},
  volume  = {8},
  number  = {1},
  pages   = {599},
  year    = {2025},
  doi     = {10.1038/s42003-025-07991-3},
  url     = {https://www.nature.com/articles/s42003-025-07991-3}
}`,
    tldrHtml: `Deep learning models that detect and classify brain states and their transitions directly
               from raw LFPs — including an autoencoder that uncovers and helps explain a previously
               undescribed brain state.`,
  },
  {
    title: 'Riemannian geometry for classification of brain states with intracortical recordings.',
    authorsHtml: '<strong>A. Marin-Llobet</strong> et al.',
    venueHtml: '<em>Advanced Intelligent Systems</em>, e202500480, 2025.',
    thumb: '/images/pub/geometricML.jpg',
    tags: [{ label: 'Neuroscience', type: 'neuro' }],
    cats: ['neuro'],
    links: [{ label: 'Paper', href: 'https://advanced.onlinelibrary.wiley.com/doi/10.1002/aisy.202500480' }],
    tldrHtml: `Representing intracortical recordings as covariance matrices and classifying brain states
               (awake, slow-oscillation, microarousal) directly on the Riemannian manifold — geometry-aware
               features that beat flat Euclidean baselines.`,
  },
  {
    title: 'End-to-end multimodal deep learning for months-long neural decoding.',
    authorsHtml: 'Y. He* and <strong>A. Marin-Llobet</strong>* et al.',
    venueHtml: 'Preprint, 2024.',
    thumb: '/images/pub/autosort.png',
    tags: [{ label: 'Neuroscience', type: 'neuro' }],
    cats: ['neuro'],
    links: [{ label: 'Paper', href: 'https://www.biorxiv.org/content/10.1101/2024.10.14.618046v1' }],
    tldrHtml: `AutoSort: an end-to-end multimodal model that turns months-long electrophysiology into
               stable, real-time neural decoding — no manual spike curation, robust as the recording
               changes over time.`,
  },
  {
    title: 'Efficient on-chip cross-subject local field potential decoding for implantable neural interfaces.',
    authorsHtml: '<strong>A. Marin-Llobet</strong> et al.',
    venueHtml: '<em>IEEE International Joint Conference on Neural Networks (IJCNN)</em>, 2025.',
    thumb: '/images/pub/IJCNN.png',
    tags: [{ label: 'Neuroscience', type: 'neuro' }],
    cats: ['neuro'],
    links: [{ label: 'Paper', href: 'https://ieeexplore.ieee.org/document/11228470/' }],
    tldrHtml: `A compact, 8-bit-quantized LFP decoder that runs on-chip (RISC-V) for implantable interfaces
               and is trained across subjects, so it generalizes to a new subject without per-person
               retraining.`,
  },

  // ── Genomics ────────────────────────────────────────────────────
  {
    title: 'MECP2 and SH3KBP1 variants associated with autism spectrum disorder and immune dysregulation.',
    authorsHtml: '<strong>A. Marin-Llobet</strong>, C. Hernando-Davalillo, H. Baide Mairena, P. Llobet-Agullo et al.',
    venueHtml: '<em>Frontiers in Immunology</em>, 17:1814088, 2026.',
    thumb: '/images/pub/mecp2.png',
    tags: [{ label: 'Genomics', type: 'genomics' }],
    cats: ['genomics'],
    links: [
      { label: 'Paper', href: 'https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2026.1814088/full' },
    ],
    tldrHtml: `Two boys with autism, immune dysregulation, and congenital cardiac anomalies, each carrying
               a distinct X-chromosome copy-number variant (an <em>MECP2</em> duplication and an
               <em>SH3KBP1</em> variant) — a case for joint genetic–immune workups in ASD.`,
  },
]
