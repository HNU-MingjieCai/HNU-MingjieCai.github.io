/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { Mail, Github, ExternalLink, ChevronRight, Menu, Search, X } from 'lucide-react';
import { motion } from 'motion/react';

// Mock data for the homepage
export const PUBLICATIONS = [
  {
    authors: "Haoran Bian, Ruihui Xu*, Chaoqun Huang*, Mingjie Cai",
    title: "SE-MGFPR: Symmetric-entropy-guided multi-granularity fuzzy similarity fusion for PageRank-based outlier detection",
    venue: "International Journal of Approximate Reasoning",
    year: "2027",
    onlineDate: "2026-11-17",
    doi: "10.1016/j.ijar.2026.109878",
    opensource: false,
    volume: "201",
    pages: "109878",
    bib: `@article{bian2027semgfpr,
      title={{SE-MGFPR}: Symmetric-entropy-guided multi-granularity fuzzy similarity fusion for {PageRank}-based outlier detection},
      author={Bian, Haoran and Xu, Ruihui and Huang, Chaoqun and Cai, Mingjie},
      journal={International Journal of Approximate Reasoning},
      volume={201},
      pages={109878},
      year={2027},
      publisher={Elsevier},
      doi={10.1016/j.ijar.2026.109878}
    }`
  },
  {
    authors: "Liangzhou Chen, Mingjie Cai*, Chaoqun Huang",
    title: "Contrastive label enhancement-based multi-label feature selection",
    venue: "Pattern Recognition",
    year: "2027",
    onlineDate: "2026-09-09",
    doi: "10.1016/j.patcog.2026.114879",
    opensource: false,
    volume: "183",
    pages: "114879",
    bib: `@article{chen2027contrastive,
      title={Contrastive label enhancement-based multi-label feature selection},
      author={Chen, Liangzhou and Cai, Mingjie and Huang, Chaoqun},
      journal={Pattern Recognition},
      volume={183},
      pages={114879},
      year={2027},
      publisher={Elsevier}
    }`
  },
  {
    authors: "Yangchun Yin, Ruihui Xu*, Chaoqun Huang*, Mingjie Cai",
    title: "Self-representation discriminative graph learning for supervised feature selection",
    venue: "Information Sciences",
    year: "2027",
    onlineDate: "2026-09-03",
    doi: "10.1016/j.ins.2026.124102",
    opensource: false,
    volume: "760",
    pages: "124102",
    bib: `@article{yin2027self,
      title={Self-representation discriminative graph learning for supervised feature selection},
      author={Yin, Yangchun and Xu, Ruihui and Huang, Chaoqun and Cai, Mingjie},
      journal={Information Sciences},
      volume={760},
      pages={124102},
      year={2027},
      publisher={Elsevier}
    }`
  },
  {
    authors: "Bin Yu*, Mengyuan Jin, Mingjie Cai*",
    title: "Density adaptive clustering via feature reconstructed information granules",
    venue: "IEEE Transactions on Knowledge and Data Engineering",
    year: "2026",
    onlineDate: "2026-11-19",
    doi: "10.1109/TKDE.2026.3755883",
    opensource: false,
    pages: "1-14",
    bib: `@article{yu2026density,
      title={Density adaptive clustering via feature reconstructed information granules},
      author={Yu, Bin and Jin, Mengyuan and Cai, Mingjie},
      journal={IEEE Transactions on Knowledge and Data Engineering},
      pages={1--14},
      year={2026},
      publisher={IEEE},
      doi={10.1109/TKDE.2026.3755883}
    }`
  },
  {
    authors: "Manyu Wang, Chaoqun Huang, Mingjie Cai*",
    title: "GDSMVC: Gated disentanglement with structural and semantic constraints for deep multiview clustering",
    venue: "IEEE Transactions on Neural Networks and Learning Systems",
    year: "2026",
    onlineDate: "2026-10-21",
    doi: "10.1109/TNNLS.2026.3742896",
    opensource: false,
    pages: "1-12",
    bib: `@article{wang2026gdsmvc,
      title={GDSMVC: Gated Disentanglement With Structural and Semantic Constraints for Deep Multiview Clustering},
      author={Wang, Manyu and Huang, Chaoqun and Cai, Mingjie},
      journal={IEEE Transactions on Neural Networks and Learning Systems},
      pages={1--12},
      year={2026},
      publisher={IEEE},
      doi={10.1109/TNNLS.2026.3742896}
    }`
  },
  {
    authors: "Jiaxin Zhan, Mingjie Cai*, Chaoqun Huang",
    title: "Reinforcement learning integrated with K-means clustering for consensus optimization with fuzzy preference relations",
    venue: "IEEE Transactions on Fuzzy Systems",
    year: "2026",
    onlineDate: "2026-09-16",
    doi: "10.1109/TFUZZ.2026.3734595",
    opensource: false,
    volume: "34",
    issue: "12",
    month: "Dec.",
    pages: "3890-3904",
    bib: `@article{zhan2026reinforcement,
      title={Reinforcement Learning Integrated With {K}-Means Clustering for Consensus Optimization With Fuzzy Preference Relations},
      author={Zhan, Jiaxin and Cai, Mingjie and Huang, Chaoqun},
      journal={IEEE Transactions on Fuzzy Systems},
      volume={34},
      number={12},
      pages={3890--3904},
      year={2026},
      month={dec},
      publisher={IEEE},
      doi={10.1109/TFUZZ.2026.3734595}
    }`
  },
  {
    authors: "Jiaxin Zhan, Chaoqun Huang, Mingjie Cai*, Hamido Fujita",
    title: "Granular ball-based evolutionary game consensus for large-scale data with fuzzy social networks",
    venue: "International Journal of Approximate Reasoning",
    year: "2026",
    onlineDate: "2026-08-25",
    doi: "10.1016/j.ijar.2026.109811",
    opensource: true,
    codeLink: "https://github.com/JustinaZhan/GBLSGDM",
    volume: "199",
    pages: "109811",
    bib: `@article{zhan2026granular,
      title={Granular ball-based evolutionary game consensus for large-scale data with fuzzy social networks},
      author={Zhan, Jiaxin and Huang, Chaoqun and Cai, Mingjie and Fujita, Hamido},
      journal={International Journal of Approximate Reasoning},
      volume={199},
      pages={109811},
      year={2026},
      publisher={Elsevier}
    }`
  },
  {
    authors: "Gongao Qi, Xiangnan Zhou*, Chaoqun Huang",
    title: "Label distribution-driven semantic discrimination enhanced hashing for cross-modal retrieval",
    venue: "Information Processing & Management",
    year: "2026",
    date: "2026-04-29",
    onlineDate: "2026-04-29",
    doi: "10.1016/j.ipm.2026.104853",
    opensource: true,
    volume: "63",
    recivetime: "2026-04-29",
    publishtime: "2026-04-29",
    pages: "104853",
    codeLink: "https://github.com/GongaoQi/L3DEH",
    bib: `@article{qi2026label,
      title={Label distribution-driven semantic discrimination enhanced hashing for cross-modal retrieval},
      author={Qi, Gongao and Zhou, Xiangnan and Huang, Chaoqun},
      journal={Information Processing & Management},
      volume={63},
      pages={104853},
      year={2026},
      publisher={Elsevier}
    }`
  },
  {
      authors: "Chenxing Jia, Chaoqun Huang, Mingjie Cai*, Weiping Ding",
      title: "Local hyperplane-constrained self-representation for manifold clustering",
      venue: "Information Processing & Management",
      year: "2026",
      date:"2026-03-19",
      onlineDate:"2026-03-19",
      doi: "10.1016/j.ipm.2026.104757",
      opensource: true,
      volume: "63",
      recivetime:"2026-03-14",
      publishtime:"2026-03-19",
      pages: "104757",
      codeLink:"https://github.com/Jchenxing",
      bib:`@article{cai2026hyperplane,
            title={Local hyperplane-constrained self-representation for manifold clustering},
            author={Jia, Chenxing and Huang, Chaoqun and Cai, Mingjie and Ding, Weiping},
            journal={Information Processing & Management},
            pages={104757},
            year={2026},
            publisher={Elsevier}
          }`
    },
    {
      authors: "Mingjie Cai, Chutian Zhou, Chaoqun Huang*, Jiaxin Zhan, Hamido Fujita",
      title: "Elastic agents in cooperative feature selection through multi-agent reinforcement learning",
      venue: "Knowledge-Based Systems",
      year: "2026",
      date:"2026-03-06",
      onlineDate:"2026-03-06",
      doi: "10.1016/j.knosys.2026.115717",
      opensource: true, 
      codeLink:"https://github.com/ChuTianZhou/EACFS",
      volume: "340",
      recivetime:"2026-03-04",
      publishtime:"2026-03-06",
      pages: "115717",
      bib:`@article{cai2026elastic,
            title={Elastic Agents in Cooperative Feature Selection through Multi-Agent Reinforcement Learning},
            author={Cai, Mingjie and Zhou, Chutian and Huang, Chaoqun and Zhan, Jiaxin and Fujita, Hamido},
            journal={Knowledge-Based Systems},
            pages={115717},
            year={2026},
            publisher={Elsevier}
          }`
    },
    {
      authors: "Jiangyuan Wang, Qiong Liu*, Mingjie Cai*, Weiping Ding",
      title: "Neural connected kernel based multiple kernel clustering",
      venue: "Information Fusion",
      year: "2026",
      date:"2025-07-04",
      onlineDate:"2025-07-04",
      doi: "10.1016/j.inffus.2025.103460",
      opensource: true,
      codeLink:"https://github.com/ukubulin/NCKMKC", 
      volume: "125",
      recivetime:"2025-06-22",
      publishtime:"2025-07-04",
      pages: "103460",
      bib:`@article{wang2026neural,
      title={Neural Connected Kernel based Multiple Kernel Clustering},
      author={Wang, Jiangyuan and Liu, Qiong and Cai, Mingjie and Ding, Weiping},
      journal={Information Fusion},
      volume={125},
      pages={103460},
      year={2026},
      publisher={Elsevier}
  }`
  },
    {
      authors: "Qiong Liu, Mingjie Cai*, Qingguo Li",
      title: "Low-dimensional representation-driven TSK fuzzy system for feature selection",
      venue: "IEEE Transactions on Fuzzy Systems",
      year: "2025",
      date:"2025-09-12",
      onlineDate:"2025-09-12",
      doi: "10.1109/TFUZZ.2025.3608935",
      opensource: true, 
      codeLinK:"https://github.com/JustinaZhan/Datasets-and-code",
      codeLink:"https://github.com/Only-sole/feature-selection",
      volume: "33",
      recivetime:"2025-09-09",
      publishtime:"2025-09-12",
      pages: "4044-4054",
      bib:`@ARTICLE{11162561,
            author={Liu, Qiong and Cai, Mingjie and Li, Qingguo},
            journal={IEEE Transactions on Fuzzy Systems}, 
            title={Low-Dimensional Representation-Driven TSK Fuzzy System for Feature Selection}, 
            year={2025},
            volume={33},
            number={11},
            pages={4044-4054},
            keywords={Feature extraction;Firing;Fuzzy systems;Computational complexity;Optimization;Training;Logic gates;Dimensionality reduction;Computational modeling;Principal component analysis;Feature selection;fuzzy systems;T-norm;uncertainty measure},
            doi={10.1109/TFUZZ.2025.3608935}
          }`
    },
    {
      authors: "Jiaxin Zhan, Mingjie Cai*, Qingguo Li",
      title: "Fuzzy clustering-based three-way asynchronous consensus for identifying manipulative and herd behaviors",
      venue: "IEEE Transactions on Fuzzy Systems",
      year: "2025",
      date:"2025-08-07",
      onlineDate:"2025-08-07",
      doi: "10.1109/TFUZZ.2025.3596689",
      volume: "33",
      recivetime:"2025-08-04",
      publishtime:"2025-08-07",
      opensource: false,
      codeLinK:"https://github.com/JustinaZhan/Datasets-and-code",
      pages: "3529-3541",
      bib:`@ARTICLE{11119305,
            author={Zhan, Jiaxin and Cai, Mingjie and Li, Qingguo},
            journal={IEEE Transactions on Fuzzy Systems}, 
            title={Fuzzy Clustering-Based Three-Way Asynchronous Consensus for Identifying Manipulative and Herd Behaviors}, 
            year={2025},
            volume={33},
            number={10},
            pages={3529-3541},
            keywords={Decision making;Costs;Imputation;Accuracy;Social networking (online);Fuzzy systems;Clustering algorithms;Complexity theory;Optimization models;Training;Enhanced fuzzy c-means clustering;incomplete fuzzy preference relation;large-scale group decision-making (LSGDM);manipulative behavior;three-way decision},
            doi={10.1109/TFUZZ.2025.3596689},
            ISSN={1941-0034},
            month={Oct},}`
    },

    {
      authors: "Xufei Guo, Qiong Liu*, Chaoqun Huang, Mingjie Cai*",
      title: "Density peaks clustering algorithm via fusing natural neighbor and fuzzy information",
      venue: "Neurocomputing",
      year: "2025",
      date:"2025-08-07",
      onlineDate:"2025-08-07",
      doi: "10.1016/j.neucom.2025.131152",
      volume: "653",
      recivetime:"2025-07-30",
      publishtime:"2025-08-07",
      opensource: true, 
      codeLink:"https://github.com/HNU-MingjieCai/FNAN_DPC_S.git",
      pages: "131152",
      bib:`@article{GUO2025131152,
            title = {Density peaks clustering algorithm via fusing natural neighbor and fuzzy information},
            journal = {Neurocomputing},
            volume = {653},
            pages = {131152},
            year = {2025},
            issn = {0925-2312},
            doi = {https://doi.org/10.1016/j.neucom.2025.131152},
            url = {https://www.sciencedirect.com/science/article/pii/S0925231225018247},
            author = {Xufei Guo and Qiong Liu and Chaoqun Huang and Mingjie Cai},
            keywords = {Density-based clustering, Density peaks, Natural neighbor, Fuzzy set theory},
            }`
    },
    {
      authors: "Baochang Ren, Mingjie Cai*, Bin Yu*",
      title: "Multi-Dueling framework for multi-agent reinforcement learning",
      venue: "Applied Soft Computing",
      year: "2025",
      date:"2025-06-21",
      onlineDate:"2025-06-21",
      doi:"10.1016/j.asoc.2025.113464",
      volume: "181",
      recivetime:"2025-06-05",
      publishtime:"2025-06-21",
      opensource: false,
      pages: "113464",
      bib:`@article{REN2025113464,
          title = {Multi-Dueling framework for multi-agent reinforcement learning},
          journal = {Applied Soft Computing},
          volume = {181},
          pages = {113464},
          year = {2025},
          issn = {1568-4946},
          doi = {https://doi.org/10.1016/j.asoc.2025.113464},
          url = {https://www.sciencedirect.com/science/article/pii/S1568494625007756},
          author = {Baochang Ren and Mingjie Cai and Bin Yu},
          keywords = {V-IGM principle, Multi-Dueling framework, Deep reinforcement learning, MDF},
          }`
    },
    {
    authors: "Mingjie Cai, Dongying Qi, Chaoqun Huang*, Jiaxin Zhan",
    title: "Prototype-based fuzzy rough sets for outlier detection",
    venue: "Fuzzy Sets and Systems",
    year: "2025",
    date:"2025-05-15",
    onlineDate:"2025-05-15",
    opensource: true,
    codeLink:"https://github.com/HNU-MingjieCai/PFRS",
    recivetime:"2025-05-10",
    publishtime:"2025-05-15",
    doi:"10.1016/j.fss.2025.109460",
    volume: "517",
    pages: "109460",
    bib:`@article{@article{CAI2025109460,
          title = {Prototype-based fuzzy rough sets for outlier detection},
          journal = {Fuzzy Sets and Systems},
          volume = {517},
          pages = {109460},
          year = {2025},
          issn = {0165-0114},
          doi = {https://doi.org/10.1016/j.fss.2025.109460},
          url = {https://www.sciencedirect.com/science/article/pii/S016501142500199X},
          author = {Mingjie Cai and Dongying Qi and Chaoqun Huang and Jiaxin Zhan},
          keywords = {Fuzzy rough sets, Outlier detection, Prototype learning},
          }`
  },
 {
    authors: "Mingjie Cai, Jiangyuan Wang, Feng Xu*, Qiong Liu, Hamido Fujita",
    title: "Anchor graph based connectivity peaks clustering",
    venue: "Knowledge-Based Systems",
    year: "2025",
    date:"2025-04-19",
    onlineDate:"2025-04-19",
    opensource: true, 
    codeLink:"https://github.com/HNU-MingjieCai/wjy_kbs.git",
    doi:"10.1016/j.knosys.2025.113498",
    volume: "319",
    recivetime:"2025-04-03",
    publishtime:"2025-04-19",
    pages: "113498",
    bib:`@article{CAI2025113498,
          title = {Anchor graph based connectivity peaks clustering},
          journal = {Knowledge-Based Systems},
          volume = {319},
          pages = {113498},
          year = {2025},
          issn = {0950-7051},
          doi = {https://doi.org/10.1016/j.knosys.2025.113498},
          url = {https://www.sciencedirect.com/science/article/pii/S0950705125005441},
          author = {Mingjie Cai and Jiangyuan Wang and Feng Xu and Qiong Liu and Hamido Fujita},
          keywords = {Density peaks, Density-based clustering, Density estimation, Connectivity density},
        }`
  },
  {
    authors: "Liangzhou Chen, Mingjie Cai*, Qingguo Li",
    title: "Multi-label feature selection with high-level semantic label relationships based on fuzzy rough sets",
    venue: "Fuzzy Sets and Systems",
    year: "2025",
    date:"2025-03-12",
    onlineDate:"2025-03-12",
    opensource: true, 
    codeLink:"https://github.com/ChenLiangZhou0402/HSR-MLFS.git",
    doi:"10.1016/j.fss.2025.109368",
    volume: "510",
    recivetime:"2025-03-06",
    publishtime:"2025-03-12",
    pages: "109368",
    bib:`@article{chen2025multi,
          title={Multi-label feature selection with high-level semantic label relationships based on fuzzy rough sets},
          author={Chen, Liangzhou and Cai, Mingjie and Li, Qingguo},
          journal={Fuzzy Sets and Systems},
          volume={510},
          pages={109368},
          year={2025},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Bin Yu, Hengjie Xie, Jingxuan Chen, Mingjie Cai*, Hamido Fujita, Weiping Ding*",
    title: "SDHGCN: A heterogeneous graph convolutional neural network combined with shadowed set",
    venue: "IEEE Transactions on Fuzzy Systems",
    year: "2025",
    date:"2024-11-08",
    onlineDate:"2024-11-08",
    opensource: false, 
    doi:"10.1109/TFUZZ.2024.3494864",
    volume: "33",
    recivetime:"2024-11-06",
    publishtime:"2024-11-08",
    pages: "881-893",
    bib:`@article{yu2024sdhgcn,
          title={SDHGCN: A heterogeneous graph convolutional neural network combined with shadowed set},
          author={Yu, Bin and Xie, Hengjie and Chen, Jingxuan and Cai, Mingjie and Fujita, Hamido and Ding, Weiping},
          journal={IEEE Transactions on Fuzzy Systems},
          volume={33},
          number={3},
          pages={881--893},
          year={2024},
          publisher={IEEE}
          }`
  },
  {
    authors: "Jiaxin Zhan, Mingjie Cai*",
    title: "A cost-minimized two-stage three-way dynamic consensus mechanism for social network-large scale group decision-making: utilizing k-nearest neighbors for incomplete fuzzy preference relations",
    venue: "Expert Systems with Applications",
    year: "2025",
    date:"2024-11-10",
    onlineDate:"2024-11-10",
    opensource: false, 
    codeLinK:"https://github.com/JustinaZhan/Datasets-and-code",
    doi:"10.1016/j.eswa.2024.125705",
    volume: "263",
    recivetime:"2024-11-03",
    publishtime:"2024-11-10",
    pages: "125705",
    bib:`@article{zhan2025cost,
          title={A cost-minimized two-stage three-way dynamic consensus mechanism for social network-large scale group decision-making: Utilizing K-nearest neighbors for incomplete fuzzy preference relations},
          author={Zhan, Jiaxin and Cai, Mingjie},
          journal={Expert Systems with Applications},
          volume={263},
          pages={125705},
          year={2025},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Qiong Liu, Mingjie Cai*, Qingguo Li, Chaoqun Huang",
    title: "Multi-label feature selection based on adaptive label enhancement and class-imbalance-aware fuzzy information entropy",
    venue: "International Journal of Approximate Reasoning",
    year: "2025",
    date:"2024-11-06",
    onlineDate:"2024-11-06",
    opensource: true,
    codeLink:"https://github.com/Only-sole/Multi-label-feature-selection-based-on-adaptive-label-enhancement-and-class-imbalance-aware-fuzzy",  
    doi:"10.1016/j.ijar.2024.109320",
    volume: "176",
    recivetime:"2024-11-01",
    publishtime:"2024-11-06",
    pages: "109320",
    bib:`@article{liu2025multi,
         title={Multi-label feature selection based on adaptive label enhancement and class-imbalance-aware fuzzy information entropy},
         author={Liu, Qiong and Cai, Mingjie and Li, Qingguo and Huang, Chaoqun},
         journal={International Journal of Approximate Reasoning},
         volume={176},
         pages={109320},
         year={2025},
         publisher={Elsevier}
       }`
  },

  {
    authors: "Mingjie Cai, Haichao Wang, Feng Xu*, Qingguo Li",
    title: "Neighborhood margin rough set: self-tuning neighborhood threshold",
    venue: "International Journal of Approximate Reasoning",
    year: "2024",
    date:"2024-08-22",
    onlineDate:"2024-08-22",
    opensource: false, 
    doi: "10.1016/j.ijar.2024.109271",
    volume: "174",
    recivetime:"2024-08-15",
    publishtime:"2024-08-22",
    pages: "109271",
    bib:`@article{cai2024neighborhood,
          title={Neighborhood margin rough set: self-tuning neighborhood threshold},
          author={Cai, Mingjie and Wang, Haichao and Xu, Feng and Li, Qingguo},
          journal={International Journal of Approximate Reasoning},
          volume={174},
          pages={109271},
          year={2024},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Qiong Liu, Mingjie Cai*, Qingguo Li",
    title: "Supervised spectral feature selection with neighborhood rough set",
    venue: "Applied Soft Computing",
    year: "2024",
    date:"2024-08-14",
    onlineDate:"2024-08-14",
    opensource: true,
    codeLink:"https://github.com/Only-sole/Supervised-spectral-feature-selection-with-neighborhood-rough-set", 
    doi: "10.1016/j.asoc.2024.112111",
    volume: "165",
    recivetime:"2024-08-06",
    publishtime:"2024-08-14",
    pages: "112111",
    bib:`@article{liu2024supervised,
          title={Supervised spectral feature selection with neighborhood rough set},
          author={Liu, Qiong and Cai, Mingjie and Li, Qingguo},
          journal={Applied Soft Computing},
          volume={165},
          pages={112111},
          year={2024},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Feng Xu, Mingjie Cai*, Qingguo Li, Jie Zhou, Hamido Fujita",
    title: "Connection density based clustering: A graph-based density clustering method",
    venue: "Applied Soft Computing",
    year: "2024",
    date:"2024-05-19",
    onlineDate:"2024-05-19",
    opensource: true,
    codeLink:"https://github.com/HNU-MingjieCai/CDBC.git", 
    doi: "10.1016/j.asoc.2024.111779",
    volume: "161",
    recivetime:"2024-05-14",
    publishtime:"2024-05-19",
    pages: "111779",
    bib:`@article{xu2024connection,
          title={Connection density based clustering: A graph-based density clustering method},
          author={Xu, Feng and Cai, Mingjie and Li, Qingguo and Zhou, Jie and Fujita, Hamido},
          journal={Applied Soft Computing},
          volume={161},
          pages={111779},
          year={2024},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Mingjie Cai, Mingzhe Yan, Zhenhua Jia*",
    title: "Fuzzy three-way rule learning and its classification methods",
    venue: "Fuzzy Sets and Systems",
    year: "2024",
    date:"2024-04-24",
    onlineDate:"2024-04-30",
    doi: "10.1016/j.fss.2024.108993",
    opensource:false,
    volume: "487",
    recivetime:"2024-01-22",
    publishtime:"2024-04-24",
    pages: "108993",
    bib:`@article{cai2024fuzzy,
          title={Fuzzy three-way rule learning and its classification methods},
          author={Cai, Mingjie and Yan, Mingzhe and Jia, Zhenhua},
          journal={Fuzzy Sets and Systems},
          volume={487},
          pages={108993},
          year={2024},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Zhishan Wu, Mingjie Cai*, Feng Xu*, Qingguo Li",
    title: "PCS-granularity weighted ensemble clustering via co-association matrix",
    venue: "Applied Intelligence",
    year: "2024",
    date:"2024-03-13",
    onlineDate:"2024-03-13",
    doi: "10.1007/s10489-024-05368-3",
    opensource:false,
    volume: "54",
    recivetime:"2024-02-26",
    publishtime:"2024-03-13",
    pages: "3884-3901",
    bib:`@article{wu2024pcs,
          title={PCS-granularity weighted ensemble clustering via Co-association matrix: Z. Wu et al.},
          author={Wu, Zhishan and Cai, Mingjie and Xu, Feng and Li, Qingguo},
          journal={Applied Intelligence},
          volume={54},
          number={5},
          pages={3884--3901},
          year={2024},
          publisher={Springer}
        }`
  },
  {
    authors: "Mingjie Cai, Mei Yan, Pei Wang*, Feng Xu",
    title: "Multi-label feature selection based on fuzzy rough sets with metric learning and label enhancement",
    venue: "International Journal of Approximate Reasoning",
    year: "2024",
    date:"2024-02-15",
    onlineDate:"2024-02-22",
    doi: "10.1016/j.ijar.2024.109149",
    opensource: true, 
    codeLink:"https://github.com/HNU-MingjieCai/EF_MLLD_FRS.git",
    volume: "168",
    recivetime:"2023-10-01",
    publishtime:"2024-02-15",
    pages: "109149",
    bib:`@article{cai2024multi,
          title={Multi-label feature selection based on fuzzy rough sets with metric learning and label enhancement},
          author={Cai, Mingjie and Yan, Mei and Wang, Pei and Xu, Feng},
          journal={International Journal of Approximate Reasoning},
          volume={168},
          pages={109149},
          year={2024},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Bin Yu, Zijian Zheng, Mingjie Cai*, Witold Pedrycz, Zeshui Xu",
    title: "CBCG: A clustering algorithm based on bidirectional conical information granularity",
    venue: "IEEE Transactions on Fuzzy Systems",
    year:"2024",
    date:"2024-05-01",
    onlineDate:"2024-05-07",
    doi: "10.1109/TFUZZ.2024.3397808",
    opensource: false, 
    volume: "32",
    recivetime:"2023-10-10",
    publishtime:"2024-05-01",
    pages: "4388-4400",
    bib:`@article{yu2024cbcg,
          title={CBCG: A clustering algorithm based on bidirectional conical information granularity},
          author={Yu, Bin and Zheng, Zijian and Cai, Mingjie and Pedrycz, Witold and Xu, Zeshui},
          journal={IEEE Transactions on Fuzzy Systems},
          volume={32},
          number={8},
          pages={4388--4400},
          year={2024},
          publisher={IEEE}
        }`,
  },

  {
    authors: "Zhenhua Jia, Mingjie Cai*, Qingguo Li",
    title: "DS-partial metric spaces and domain theory",
    venue: "Topology and its Applications",
    year: "2024",
    date:"2024-11-03",
    onlineDate:"2024-01-17",
    doi: "10.1016/j.topol.2024.108829",
    opensource: false, 
    volume: "344",
    recivetime:"2023-09-26",
    publishtime:"2024-12-03",
    pages: "108829",
    bib:`@article{jia2024ds,
          title={DS-partial metric spaces and domain theory},
          author={Jia, Zhenhua and Cai, Mingjie and Li, Qingguo},
          journal={Topology and its Applications},
          volume={344},
          pages={108829},
          year={2024},
          publisher={Elsevier}
        }`
  },

  {
    authors: "Bin Yu, Zijian Zheng, Mingjie Cai*, Witold Pedrycz, Weiping Ding",
    title: "FRCM: A fuzzy rough c-means clustering method",
    venue: "Fuzzy Sets and Systems",
    year: "2024",
    date:"2024-01-06",
    onlineDate:"2024-01-11",
    doi: "10.1016/j.fss.2024.108860",
    opensource: false, 
    volume: "480",
    recivetime:"2023-10-28",
    publishtime:"2024-01-06",
    pages: "108860",
    bib:`@article{yu2024frcm,
          title={FRCM: A fuzzy rough c-means clustering method},
          author={Yu, Bin and Zheng, Zijian and Cai, Mingjie and Pedrycz, Witold and Ding, Weiping},
          journal={Fuzzy Sets and Systems},
          volume={480},
          pages={108860},
          year={2024},
          publisher={Elsevier}
        }`
  },
  {
    authors: "Feng Xu, Mingjie Cai*, Qingguo Li, Haichao Wang, Hamido Fujita",
    title: "Shared neighbors rough set model and neighborhood classifiers",
    venue: "Expert Systems with Applications",
    year: "2024",
    date:"2024-12-13",
    onlineDate:"2023-12-16",
    doi: "10.1016/j.eswa.2023.122965",
    opensource: true,
    codeLink:"https://github.com/HNU-MingjieCai/SNRS.git", 
    volume: "244",
    recivetime:"2023-09-29",
    publishtime:"2024-12-13",
    pages: "122965",
    bib:`@article{xu2024shared,
          title={Shared neighbors rough set model and neighborhood classifiers},
          author={Xu, Feng and Cai, Mingjie and Li, Qingguo and Wang, Haichao and Fujita, Hamido},
          journal={Expert Systems with Applications},
          volume={244},
          pages={122965},
          year={2024},
          publisher={Elsevier}
        }`
 },
 {
    authors: "Bin Yu, Ruihui Xu, Mingjie Cai*, Weiping Ding",
    title: "A clustering method based on multi-positive-negative granularity and attenuation-diffusion pattern",
    venue: "Information Fusion",
    year: "2024",
    date:"2023-11-07",
    onlineDate:"2023-11-10",
    doi: "10.1016/j.inffus.2023.102137",
    opensource: false, 
    volume: "103",
    recivetime:"2023-04-23",
    publishtime:"2023-11-07",
    pages: "102137",
    bib:`@article{yu2024clustering,
          title={A clustering method based on multi-positive--negative granularity and attenuation-diffusion pattern},
          author={Yu, Bin and Xu, Ruihui and Cai, Mingjie and Ding, Weiping},
          journal={Information Fusion},
          volume={103},
          pages={102137},
          year={2024},
          publisher={Elsevier}
        }`
 },
 {
    authors: "Wanting Cai, Mingjie Cai*, Qingguo Li, Qiong Liu",
    title: "Three-way imbalanced learning based on fuzzy twin SVM",
    venue: "Applied Soft Computing",
    year: "2024",
    date:"2023-11-16",
    onlineDate:"2023-11-18",
    doi: "10.1016/j.asoc.2023.111066",
    opensource: true,
    codeLink:"https://github.com/HNU-MingjieCai/capsule-4578877.git", 
    volume: "150",
    recivetime:"2023-03-19",
    publishtime:"2023-11-16",
    pages: "111066",
    bib:`@article{cai2024three,
          title={Three-way imbalanced learning based on fuzzy twin SVM},
          author={Cai, Wanting and Cai, Mingjie and Li, Qingguo and Liu, Qiong},
          journal={Applied Soft Computing},
          volume={150},
          pages={111066},
          year={2024},
          publisher={Elsevier}
        }`
 },
 {
    authors: "Mingjie Cai, Zhishan Wu, Qingguo Li, Feng Xu*, Jie Zhou",
    title: "GFDC: A granule fusion density-based clustering with evidential reasoning",
    venue: "International Journal of Approximate Reasoning",
    year: "2024",
    date:"2023-10-26",
    onlineDate:"2023-10-31",
    doi: "10.1016/j.ijar.2023.109075",
    opensource: false, 
    volume: "164",
    recivetime:"2023-08-23",
    publishtime:"2023-10-26",
    pages: "109075",
    bib:`@article{cai2024gfdc,
          title={GFDC: A granule fusion density-based clustering with evidential reasoning},
          author={Cai, Mingjie and Wu, Zhishan and Li, Qingguo and Xu, Feng and Zhou, Jie},
          journal={International Journal of Approximate Reasoning},
          volume={164},
          pages={109075},
          year={2024},
          publisher={Elsevier}
        }`
 },
 {
    authors: "Bin Yu, Hengjie Xie, Mingjie Cai*, Weiping Ding*",
    title: "MG-GCN: Multi-granularity graph convolutional neural network for multi-label classification in multi-label information system",
    venue: "IEEE Transactions on Emerging Topics in Computational Intelligence",
    year: "2024",
    date:"2023-07-08",
    onlineDate:"2023-08-11",
    doi: "10.1109/TETCI.2023.3300303",
    opensource: false, 
    volume: "8",
    recivetime:"2023-06-03",
    publishtime:"2023-07-08",
    pages: "288-299",
    bib:`@article{yu2023mg,
          title={MG-GCN: Multi-granularity graph convolutional neural network for multi-label classification in multi-label information system},
          author={Yu, Bin and Xie, Hengjie and Cai, Mingjie and Ding, Weiping},
          journal={IEEE Transactions on Emerging Topics in Computational Intelligence},
          volume={8},
          number={1},
          pages={288--299},
          year={2023},
          publisher={IEEE}
        }`
},

{
    authors: "Zhuo Long, Mingjie Cai*, Qingguo Li, Yizhu Li, Wanting Cai",
    title: "Convex granules and convex covering rough sets",
    venue: "Engineering Applications of Artificial Intelligence",
    year: "2023",
    date:"2023-05-19",
    onlineDate:"2023-06-07",
    doi: "10.1016/j.engappai.2023.106509",
    opensource: false, 
    volume: "124",
    recivetime:"2021-11-09",
    publishtime:"2023-05-19",
    pages: "106509",
    bib:`@article{long2023convex,
          title={Convex granules and convex covering rough sets},
          author={Long, Zhuo and Cai, Mingjie and Li, Qingguo and Li, Yizhu and Cai, Wanting},
          journal={Engineering Applications of Artificial Intelligence},
          volume={124},
          pages={106509},
          year={2023},
          publisher={Elsevier}
        }`
},
{
    authors: "Lu Gao, Mingjie Cai*, Qingguo Li",
    title: "A relative granular ratio-based outlier detection method in heterogeneous data",
    venue: "Information Sciences",
    year: "2023",
    date:"2022-11-27",
    onlineDate:"2022-12-05",
    doi: "10.1016/j.ins.2022.11.154",
    opensource: false, 
    volume: "622",
    recivetime:"2022-07-26",
    publishtime:"2022-11-27",
    pages: "710-731",
    bib:`@article{gao2023relative,
          title={A relative granular ratio-based outlier detection method in heterogeneous data},
          author={Gao, Lu and Cai, Mingjie and Li, Qingguo},
          journal={Information Sciences},
          volume={622},
          pages={710--731},
          year={2023},
          publisher={Elsevier}
        }`
},
{
    authors: "Feng Xu, Mingjie Cai*, Huailing Song, Jianhua Dai",
    title: "The selection of feasible strategies based on consistency measurement of cliques",
    venue: "Information Sciences",
    year: "2022",
    date:"2021-10-30",
    onlineDate:"2021-11-15",
    doi: "10.1016/j.ins.2021.10.080",
    opensource: true,
    codeLink:"https://github.com/HNU-MingjieCai/NMRS.git", 
    volume: "583",
    recivetime:"2021-01-09",
    publishtime:"2021-10-30",
    pages: "33-55",
    bib:`@article{xu2022selection,
          title={The selection of feasible strategies based on consistency measurement of cliques},
          author={Xu, Feng and Cai, Mingjie and Song, Huailing and Dai, Jianhua},
          journal={Information Sciences},
          volume={583},
          pages={33--55},
          year={2022},
          publisher={Elsevier}
        }`
},
{
    authors: "Dan Yang, Mingjie Cai*, Qingguo Li, Feng Xu",
    title: "Multigranulation fuzzy probabilistic rough set model on two universes",
    venue: "International Journal of Approximate Reasoning",
    year: "2022",
    date:"2022-03-05",
    onlineDate:"2022-03-14",
    doi: "10.1016/j.ijar.2022.03.002",
    opensource: false, 
    volume: "145",
    recivetime:"2021-07-27",
    publishtime:"2022-03-05",
    pages: "18-35",
    bib:`@article{yang2022multigranulation,
          title={Multigranulation fuzzy probabilistic rough set model on two universes},
          author={Yang, Dan and Cai, Mingjie and Li, Qingguo and Xu, Feng},
          journal={International Journal of Approximate Reasoning},
          volume={145},
          pages={18--35},
          year={2022},
          publisher={Elsevier}
        }`
},
{
    authors: "Yizhu Li, Mingjie Cai*, Jie Zhou. Qingguo Li",
    title: "Accelerated multi-granularity reduction based on neighborhood rough sets",
    venue: "Applied Intelligence",
    year: "2022",
    date:"2022-04-04",
    onlineDate:"2022-04-04",
    doi: "10.1007/s10489-022-03371-0",
    opensource: false, 
    volume: "52",
    recivetime:"2022-02-09",
    publishtime:"2022-04-04",
    pages: "17636-17651",
    bib:`@article{li2022accelerated,
          title={Accelerated multi-granularity reduction based on neighborhood rough sets},
          author={Li, Yizhu and Cai, Mingjie and Zhou, Jie and Li, Qingguo},
          journal={Applied Intelligence},
          volume={52},
          number={15},
          pages={17636--17651},
          year={2022},
          publisher={Springer}
        }`
 },

  
];

type Publication = (typeof PUBLICATIONS)[number];

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const highlightPublicationText = (
  text: string,
  query: string,
): React.ReactNode => {
  const searchTerm = query.trim();

  if (!searchTerm) return text;

  const matches = Array.from(
    text.matchAll(new RegExp(escapeRegExp(searchTerm), 'gi')),
  );

  if (matches.length === 0) return text;

  const highlightedText: React.ReactNode[] = [];
  let cursor = 0;

  matches.forEach((match, index) => {
    const start = match.index ?? 0;
    const end = start + match[0].length;

    if (start > cursor) highlightedText.push(text.slice(cursor, start));
    highlightedText.push(
      <mark
        key={`${start}-${index}`}
        data-search-highlight="true"
        className="rounded-sm bg-amber-200/80 px-0.5 text-inherit"
      >
        {text.slice(start, end)}
      </mark>,
    );
    cursor = end;
  });

  if (cursor < text.length) highlightedText.push(text.slice(cursor));

  return highlightedText;
};

export const filterPublications = (
  publications: ReadonlyArray<Publication>,
  query: string,
): ReadonlyArray<Publication> => {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (!normalizedQuery) return publications;

  return publications.filter(publication =>
    [publication.title, publication.authors, publication.venue].some(value =>
      value.toLocaleLowerCase().includes(normalizedQuery),
    ),
  );
};

type PublicationBibSource = {
  authors: string;
  bib?: string;
  pages?: string;
  title: string;
  venue: string;
  volume?: string;
  year: string;
};

export const generateBib = (pub: PublicationBibSource) => {
  if (pub.bib) return pub.bib;
  const firstAuthor = pub.authors.split(',')[0].split(' ').pop();
  const key = `${firstAuthor}${pub.year}${pub.title.split(' ')[0].toLowerCase()}`;
  return `@article{${key},
  author = {${pub.authors}},
  title = {${pub.title}},
  journal = {${pub.venue}},
  year = {${pub.year}}${pub.volume ? `,\n  volume = {${pub.volume}}` : ""}${pub.pages ? `,\n  pages = {${pub.pages}}` : ""}
}`;
};

type PhotoMember = {
  image: string;
  name: string;
  profileUrl?: string;
  role: string;
  title?: string;
};

const TEACHERS: PhotoMember[] = [
  { name: "Mingjie Cai", role: "Professor", title: "Doctoral Supervisor", image: "/images/caimingjie.jpg" },
  {
    name: "Chaoqun Huang",
    role: "Assistant Professor",
    image: "/images/huangchaoqun.jpg",
    profileUrl: "https://chaoqunh.github.io",
  },
  {
    name: "Feng Xu",
    role: "Assistant Professor",
    image: "/images/xufeng.jpg",
    profileUrl: "https://www.csust.edu.cn/stxy/info/1028/10305.htm",
  },
  {
    name: "Zhenhua Jia",
    role: "Assistant Professor",
    image: "/images/jiazhenhua.jpg",
    profileUrl: "https://jia-zhenhua.github.io/",
  },
  {
    name: "Qiong Liu",
    role: "Assistant Professor",
    image: "/images/liuqiong.jpg",
    profileUrl: "https://liuqiong-ecjtu.github.io",
  },
];

const PHD_STUDENTS: PhotoMember[] = [
  {
    name: "Jiaxin Zhan",
    role: "PhD student",
    image: "/images/zhanjiaxin.jpg",
    profileUrl: "https://github.com/JustinaZhan",
  },
  {
    name: "Gongao Qi",
    role: "PhD student",
    image: "/images/qigongao.jpg",
    profileUrl: "https://github.com/GongaoQi",
  },
  {
    name: "Ruihui Xu",
    role: "PhD student",
    image: "/images/xuruihui.jpg",
    profileUrl: "https://github.com/ruihuixucn",
  },
  {
    name: "Liangzhou Chen",
    role: "PhD student",
    image: "/images/chenliangzhou.jpg",
    profileUrl: "https://github.com/ChenLiangZhou0402",
  },
  {
    name: "Chenxing Jia",
    role: "PhD student",
    image: "/images/jiachenxing.jpg",
    profileUrl: "https://github.com/Jchenxing",
  },
  {
    name: "Chutian Zhou",
    role: "PhD student",
    image: "/images/zhouchutian.jpg",
    profileUrl: "https://github.com/ChuTianZhou",
  },
  {
    name: "Ziran Wang",
    role: "PhD student",
    image: "/images/wangziran.jpg",
    profileUrl: "https://github.com/Ragnaros3",
  },
];

const MASTER_STUDENTS = [
  "Haoran Bian",
  "Wuchong Zhang",
  "Xiaofei Liu",
  "Zhijie Tang",
  "Daochao Tian",
  "Qikai Wei",
];

const ALUMNI = [
  "Dan Yang",
  "Zhishan Wu",
  "Lu Gao",
  "Haichao Wang",
  "Mei Yan",
  "Dongying Qi",
  "Jiangyuan Wang",
  "Heng Lv",
  "Manyu Wang",
  "Mingzhe Yan",
  "Xufei Guo",
  "Yizhu Li",
];

const PhotoMemberCard = ({ member }: { member: PhotoMember }) => (
  <article className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/10">
    <div className="aspect-[4/5] overflow-hidden bg-slate-100">
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="border-t border-slate-100 px-4 py-4 text-center">
      <h4 className="text-sm font-bold tracking-wide text-blue-700">{member.name}</h4>
      <p className="mt-1 text-xs font-medium text-slate-500">{member.role}</p>
      {'title' in member && member.title && (
        <p className="mt-0.5 text-xs text-slate-400">{member.title}</p>
      )}
      {member.profileUrl && (
        <a
          href={member.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
        >
          Personal page <ExternalLink size={12} aria-hidden="true" />
        </a>
      )}
    </div>
  </article>
);

const MemberSectionHeading = ({ count, title }: { count?: number; title: string }) => (
  <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-3">
    <span className="h-6 w-1 rounded-full bg-blue-600" aria-hidden="true" />
    <h3 className="text-xl font-bold tracking-tight text-slate-900">{title}</h3>
    {typeof count === 'number' && (
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500">
        {count}
      </span>
    )}
  </div>
);

export function GroupMembersPage() {
  return (
    <div className="space-y-14">
      <section data-member-section="teachers" aria-labelledby="teachers-heading">
        <div id="teachers-heading">
          <MemberSectionHeading title="Teachers" count={TEACHERS.length} />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-5 md:gap-4">
          {TEACHERS.map(member => (
            <div key={member.name} className="contents">
              <PhotoMemberCard member={member} />
            </div>
          ))}
        </div>
      </section>

      <section data-member-section="phd-students" aria-labelledby="phd-students-heading">
        <div id="phd-students-heading">
          <MemberSectionHeading title="PhD Students" count={PHD_STUDENTS.length} />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-5 md:gap-4">
          {PHD_STUDENTS.map(member => (
            <div key={member.name} className="contents">
              <PhotoMemberCard member={member} />
            </div>
          ))}
        </div>
      </section>

      <section data-member-section="master-students" aria-labelledby="master-students-heading">
        <div id="master-students-heading">
          <MemberSectionHeading title="Master's Students" count={MASTER_STUDENTS.length} />
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {MASTER_STUDENTS.map(name => (
            <li
              key={name}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section data-member-section="alumni" aria-labelledby="alumni-heading">
        <div id="alumni-heading">
          <MemberSectionHeading title="Alumni" count={ALUMNI.length} />
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {ALUMNI.map(name => (
            <li
              key={name}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const NAV_ITEMS = [
  'Publications',
  'Group Members',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Publications');
  const [currentPage, setCurrentPage] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [avatarClicks, setAvatarClicks] = useState(0);
  const [showVisitorPopup, setShowVisitorPopup] = useState(false);
  const [publicationQuery, setPublicationQuery] = useState('');
  const publicationSearchRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    const next = avatarClicks + 1;
    if (next >= 5) {
      setAvatarClicks(0);
      setShowVisitorPopup(true);
    } else {
      setAvatarClicks(next);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    });
  };

  const clearPublicationSearch = () => {
    setPublicationQuery('');
    publicationSearchRef.current?.focus();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Publications':
        const filteredPubs = filterPublications(PUBLICATIONS, publicationQuery);
        const sortedPubs = [...filteredPubs].sort((a, b) => {
          const yearDifference = parseInt(b.year) - parseInt(a.year);

          return yearDifference || b.onlineDate.localeCompare(a.onlineDate);
        });
        const years = [...new Set(sortedPubs.map(p => p.year))].sort((a, b) => parseInt(b) - parseInt(a));

        return (
          <div className="space-y-8">
            {/* Year Navigation */}
            <div className="flex flex-wrap gap-2 sticky top-[65px] bg-white/95 backdrop-blur-md py-4 z-10 border-b border-slate-100 -mx-4 px-4 shadow-sm sm:shadow-none">
              <span className="text-sm font-bold text-slate-400 mr-2 self-center">Jump to:</span>
              {years.map(year => (
                <button
                  key={year}
                  onClick={() => {
                    const el = document.getElementById(`year-${year}`);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-3 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white transition-all"
                >
                  {year}
                </button>
              ))}
              <div className="relative w-full sm:ml-auto sm:w-64" data-publication-search="true">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
                <input
                  ref={publicationSearchRef}
                  type="search"
                  aria-label="Search publications"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Title / Author / Journal"
                  value={publicationQuery}
                  onChange={event => setPublicationQuery(event.target.value)}
                  className="h-9 w-full appearance-none rounded-full border border-slate-200 bg-white pl-9 pr-9 text-sm text-slate-800 shadow-sm outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 [&::-webkit-search-cancel-button]:appearance-none"
                />
                {publicationQuery && (
                  <button
                    type="button"
                    aria-label="Clear publication search"
                    onClick={clearPublicationSearch}
                    className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {years.length > 0 ? (
              <div className="space-y-10">
                {years.map(year => (
                  <div key={year} id={`year-${year}`} className="scroll-mt-32">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <span className="w-1 h-5 bg-blue-600 rounded-full"></span>
                      {year}
                    </h3>
                    <div className="space-y-3">
                      {sortedPubs.filter(p => p.year === year).map((pub, i) => (
                      <article
                        key={pub.doi || `${pub.year}-${i}`}
                        data-publication-doi={pub.doi}
                        className="flex gap-3 group"
                      >
                        <span className="text-slate-400 font-mono text-xs w-5 flex-shrink-0 pt-1">{i + 1}.</span>
                        <div className="flex-1 text-[14px] leading-relaxed text-slate-800 text-justify">
                          <span className="font-bold">{highlightPublicationText(pub.authors, publicationQuery)}. </span>
                          <span>{highlightPublicationText(pub.title, publicationQuery)}, </span>
                          <span className="text-emerald-700 font-semibold">{highlightPublicationText(pub.venue, publicationQuery)}</span>
                          <span>, {pub.volume && `${pub.volume} `}({pub.year}){pub.pages && ` ${pub.pages}`}. </span>
                          <a href={pub.doi ? `https://doi.org/${pub.doi}` : ((pub as any).pdfLink || "#")} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium ml-1">[DOI]</a>
                          <button 
                            onClick={() => copyToClipboard(generateBib(pub))}
                            className="text-blue-600 hover:underline font-medium ml-2 align-baseline"
                            title="Copy BibTeX"
                          >
                            [BibTex]
                          </button>
                          {/* <div className="inline-block relative group/time ml-2 align-baseline">
                            <button className="text-blue-600 hover:underline font-medium cursor-help">
                              [Time]
                            </button>
                            <div className="absolute left-0 bottom-full mb-2 hidden group-hover/time:block z-50 w-64 bg-slate-900 text-white text-[13px] p-4 rounded-xl shadow-2xl border border-white/10 backdrop-blur-md">
                              <div className="space-y-2">
                                <div className="flex justify-between gap-4">
                                  <span className="text-white/50">Online:</span>
                                  <span className="font-mono font-medium">{pub.onlineDate || pub.date || pub.year}</span>
                                </div>
                                <div className="flex justify-between gap-4">
                                  <span className="text-white/50">Published:</span>
                                  <span className="font-mono font-medium">{pub.publishDate || pub.year}</span>
                                </div>
                                <div className="flex justify-between gap-4 pt-2 border-t border-white/10">
                                  <span className="text-white/50">Level:</span>
                                  <span className="text-emerald-400 font-bold">{pub.journalLevel || "N/A"}</span>
                                </div>
                              </div>
                              <div className="absolute left-4 top-full w-2.5 h-2.5 bg-slate-900 rotate-45 -translate-y-1.5" />
                            </div>
                          </div> */}
                          {pub.opensource && (
                            <a
                              href={(pub as any).codeLink || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline font-medium ml-2"
                            >
                              [Code]
                            </a>
                          )}
                          <time
                            dateTime={pub.onlineDate}
                            data-online-date={pub.onlineDate}
                            className="ml-2 text-[11px] font-normal text-slate-500 whitespace-nowrap align-baseline"
                          >
                            Online: {pub.onlineDate}
                          </time>
                        </div>
                      </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div role="status" className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center">
                <Search aria-hidden="true" className="mx-auto mb-3 h-6 w-6 text-slate-300" />
                <p className="text-sm font-semibold text-slate-700">No publications found</p>
                <p className="mt-1 text-xs text-slate-500">Try a paper title, author, or journal name.</p>
                <button
                  type="button"
                  onClick={clearPublicationSearch}
                  className="mt-4 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        );
      case 'Group Members':
        return <GroupMembersPage />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Mobile Backdrop */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-80 bg-slate-900 text-white overflow-hidden z-40 transition-transform duration-300 transform lg:translate-x-0 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:flex flex-col`}>
        {/* Sidebar Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/university/800/1200?blur=5" 
            alt="Background" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-slate-900/90" />
        </div>

        {/* Profile Section */}
        <div className="relative z-10 pt-12 pb-8 px-6 flex flex-col items-center text-center">
          {/* Mobile Close Button */}
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
          <div className="w-40 h-40 rounded-full border-4 border-white/20 overflow-hidden mb-6 shadow-2xl">
            <img 
              src="https://imggrzy.hnu.edu.cn/image/f94698cd-9ad3-a644-a2b9-b82b5158c594.jpg" 
              alt="Mingjie Cai" 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/profile/400/400";
              }}
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-wider uppercase mb-1">Mingjie Cai</h1>
          <p className="text-sm font-medium text-white/70 uppercase tracking-widest">Professor</p>
          <p className="text-xs font-medium text-white/50 uppercase tracking-widest">Doctoral Supervisor</p>
          <p className="text-xs font-medium text-white/40 uppercase tracking-widest mt-2">Hunan University, Changsha, Hunan, China</p>
          <p>
          (
          <a href="https://grzy.hnu.edu.cn/site/index/caimingjie" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline underline-offset-2">Chinese</a>
          ,{" "}
          <a href="https://hnu-mingjiecai.github.io/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline underline-offset-2">English</a>
          )
          </p> 

        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex-1 mt-4 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActiveTab(item);
                setCurrentPage(1);
                setIsMenuOpen(false);
              }}
              className={`nav-link w-full text-left flex items-center justify-between ${activeTab === item ? 'active' : ''}`}
            >
              <span>{item}</span>
              {activeTab === item && <ChevronRight size={16} className="text-white/50" />}
            </button>
          ))}

          {/* Profile Links & IDs */}
          <div className="px-6 py-6 space-y-5 text-sm text-white/60 border-t border-white/10 mt-4">
            <div className="space-y-2">
              {/*<p className="font-bold text-white/40 uppercase tracking-widest text-xs"> </p>*/}
              <p className="block"><a href="https://orcid.org/0000-0003-3652-2022" target="_blank" rel="noopener noreferrer" className="block hover:text-white transition-colors flex items-center gap-1">
                ORCID: 0000-0003-3652-2022 <ExternalLink size={12} />              </a></p>
              <p className="block"><a href="https://scholar.google.com/citations?user=TRlJc-UAAAAJ" target="_blank" rel="noopener noreferrer" className="block hover:text-white transition-colors flex items-center gap-1">
                Google Scholar <ExternalLink size={12} /></a></p>
              {/* <p className="block">WoS: GQO-8825-2022</p>
              <p className="block">Scopus ID: 56405957700</p>  */}
            </div>
          </div>
        </nav>

        {/* Footer Contact */}
        <div className="relative z-10 p-6 border-t border-white/10 bg-slate-900/50 backdrop-blur-sm">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Get in Touch</p>
          <div className="space-y-3 mb-2">
            <a href="mailto:mingjiecai@hnu.edu.cn" className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors">
              <Mail size={16} /> mingjiecai@hnu.edu.cn
            </a>
            <a href="mailto:cmjlong@163.com" className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition-colors">
              <Mail size={16} /> cmjlong@163.com
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-80 min-h-screen">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
            <span className="font-bold text-slate-900 tracking-tight">Mingjie Cai</span>
          </div>
          <div
            className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 cursor-pointer"
            onClick={handleAvatarClick}
          >
            <img
              src="https://imggrzy.hnu.edu.cn/image/f94698cd-9ad3-a644-a2b9-b82b5158c594.jpg"
              alt="Mingjie Cai"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/profile/100/100";
              }}
              referrerPolicy="no-referrer"
            />
          </div>
        </header>

        {/* Desktop Header (top right) */}
        <header className="hidden lg:flex sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 py-4 justify-end items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-700">Mingjie Cai</p>
          </div>
          <div
            className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 cursor-pointer"
            onClick={handleAvatarClick}
          >
            <img
              src="https://imggrzy.hnu.edu.cn/image/f94698cd-9ad3-a644-a2b9-b82b5158c594.jpg"
              alt="Mingjie Cai"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/profile/100/100";
              }}
              referrerPolicy="no-referrer"
            />
          </div>
        </header>

        {/* Content Area */}
        <div className={`max-w-5xl mx-auto ${activeTab === 'Publications' ? 'px-4 py-6' : 'px-8 py-12'}`}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b-2 border-slate-100">
              {activeTab}
            </h2>

            {renderContent()}
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="max-w-5xl mx-auto px-8 py-12 mt-12 border-t border-slate-100 flex justify-center items-center text-xs text-slate-400">
          <p>© 2026 ISGroup. All rights reserved.</p>
        </footer>
      </main>

      {/* Visitor Popup */}
      {showVisitorPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          onClick={() => setShowVisitorPopup(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-8 text-center space-y-4 min-w-[280px]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-slate-400 text-sm uppercase tracking-widest">Visitor Stats</p>
            <div className="space-y-2">
              <p className="text-3xl font-bold text-slate-900">
                {(() => {
                  const pv = document.getElementById('busuanzi_value_site_pv')?.textContent;
                  return pv ? pv : '--';
                })()}
              </p>
              <p className="text-slate-500 text-sm">Total Page Views</p>
            </div>
            <div className="w-full h-px bg-slate-100" />
            <div className="space-y-2">
              <p className="text-3xl font-bold text-slate-900">
                {(() => {
                  const uv = document.getElementById('busuanzi_value_site_uv')?.textContent;
                  return uv ? uv : '--';
                })()}
              </p>
              <p className="text-slate-500 text-sm">Total Unique Visitors</p>
            </div>
            <button
              onClick={() => setShowVisitorPopup(false)}
              className="mt-4 px-6 py-2 bg-slate-900 text-white text-sm rounded-full hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu Button (Removed in favor of top header) */}
      {/* Toast Notification */}
      {showToast && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl z-50 flex items-center gap-2"
        >
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-sm font-medium">BibTeX copied to clipboard!</span>
        </motion.div>
      )}
    </div>
  );
}
