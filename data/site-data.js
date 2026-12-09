/**
 * 浙江大学 MetaMind 课题组 — 网站数据文件
 * 内容依据同目录《网站内容.md》（2026 年 12 月 8 日）整理。
 */

window.LAB_DATA = {
  // 1. 课题组基本信息
  meta: {
    nameZh: "浙江大学 MetaMind 课题组",
    nameEn: "MetaMind Lab · Zhejiang University",
    shortName: "MetaMind",
    affiliation: "浙江大学人工智能学院",
    tagline: "我们研究智能体如何利用每次任务的反馈，改进下一次规划、推理和行动。",
    paragraphs: [
      "MetaMind 是浙江大学的人工智能研究团队，由人工智能学院朱强教授牵头。研究涵盖智能体、递归自我改进、数据合成与评测、世界模型。我们尤其关注模型出错之后会发生什么——系统能否找到错误的原因，主动获取缺失的信息，并在新的任务中检验改进是否有效？",
      "在 AI for Science（AI4Science）方向，课题组与浙江大学药学院周展老师课题组、地球科学学院张丰老师课题组合作，利用虚拟细胞研究细胞状态变化，利用遥感影像研究城市人口流动，并探索让智能体读懂地学数据、调用科学模型，推演不同条件下的海岸带环境变化。"
    ],
    address: "浙江大学玉泉校区曹光彪主楼 545 室",
    email: "zhuq@zju.edu.cn",
    piHomepage: "https://person.zju.edu.cn/zhuq",
    github: "https://github.com/zju-metamind",
    schoolLogo: "assets/logos/zju.svg",
    heroImage: "assets/images/hero-visual.svg",
    studentCount: "30+",
    updatedDate: "2026-12-08",
    copyrightYear: "2026"
  },

  // 发表刊物与学术会议标识
  venues: [
    { name: "Nature Communications", logo: "assets/logos/nature-comm.svg", wide: true },
    { name: "ICML", logo: "assets/logos/icml.svg" },
    { name: "ICLR", logo: "assets/logos/iclr.svg" },
    { name: "ACL / EMNLP", logo: "assets/logos/acl.svg" },
    { name: "CVPR", logo: "assets/logos/cvpr.svg" },
    { name: "ECCV", logo: "assets/logos/eccv.svg" },
    { name: "AAAI", logo: "assets/logos/aaai.svg", wide: true },
    { name: "MICCAI", logo: "assets/logos/miccai.svg", wide: true },
    { name: "IEEE", logo: "assets/logos/ieee.svg" },
    { name: "ACM", logo: "assets/logos/acm.svg" }
  ],

  // 2. 研究方向与科研项目
  research: {
    overview: "课题组围绕智能体的学习、推理、评测与跨学科应用开展基础与前沿研究。",
    topics: [
      {
        id: "agentic",
        code: "01",
        diagram: "assets/images/research-agentic.svg",
        title: "智能体与多智能体协作",
        titleEn: "Agentic AI & Multi-Agent Systems",
        summary:
          "当用户的要求不完整时，智能体应该追问什么？检索了多份材料后，什么时候可以作答？我们研究智能体怎样识别信息缺口、安排步骤、调用工具，并在执行过程中调整计划。对于需要多个智能体协作的任务，我们还研究如何分配角色、传递信息，以及协作带来的收益能否抵得上额外的推理开销。",
        representativeWorks: [
          { title: "Don’t Guess, Ask Wisely", url: "https://aclanthology.org/2026.emnlp-main.1370/" },
          { title: "MetaRAG", url: "https://aclanthology.org/2026.emnlp-main.461/" },
          { title: "MAS-Architect", url: "https://proceedings.mlr.press/v306/huang26by.html" }
        ]
      },
      {
        id: "rsi",
        code: "02",
        diagram: "assets/images/research-rsi.svg",
        title: "递归自我改进",
        titleEn: "Recursive Self-Improvement (RSI)",
        summary:
          "一次代码修复失败，可能是模型误解了报错，也可能是智能体没有读到关键文件。我们从执行记录中定位原因，研究智能体能否自主提出、比较和选择改进方案。改进的对象既包括模型本身，也包括负责管理上下文、工具和执行流程的运行框架（Harness）。我们还尝试把反复出现的错误转化为新的评测任务，检验系统能否把经验迁移到其他场景，并逐步学会更有效地改进自身。",
        note: "相关工作包括长程任务中的轨迹选择、规划中的约束学习和长视频工具调用。",
        representativeWorks: [
          { title: "STAPO", url: "https://aclanthology.org/2026.acl-long.1308/" },
          { title: "CARL", url: "https://aclanthology.org/2026.findings-acl.1069/" },
          {
            title: "META",
            url: "https://openaccess.thecvf.com/content/CVPR2026/html/Huang_META_Meta_Evolution_of_Tool_Trajectory_Adaptation_for_Long-Video_Understanding_CVPR_2026_paper.html"
          }
        ]
      },
      {
        id: "dcai",
        code: "03",
        diagram: "assets/images/research-dcai.svg",
        title: "数据合成与可信评测",
        titleEn: "Data-Centric AI (DCAI)",
        summary:
          "我们研究怎样构造既有难度、又能核验答案的训练数据。例如，把数学和物理题里的推理步骤拆成可组合的单元，构造新问题，并检查给定条件能否推出答案。对开放式问题，我们研究如何评价推理过程。以“假如智能手机没有普及，社会会怎样变化”为例，答案可以有多种，但需要说明变化是如何发生的。我们在 WhatIfBench 中用 PRISM 将回答表示为因果图，检查推理是否偏离前提、是否遗漏关键环节。",
        note: "团队也研究视觉证据、模型置信度与实际正确率之间的关系，以及如何区分模型对城市事实的记忆和空间推理能力。",
        representativeWorks: [
          { title: "WhatIfBench", url: "https://aclanthology.org/2026.findings-emnlp.807/" },
          {
            title: "多模态模型置信度研究",
            url: "https://openaccess.thecvf.com/content/CVPR2026/html/Du_Linking_Perception_Confidence_and_Accuracy_in_MLLMs_CVPR_2026_paper.html"
          },
          { title: "UrbanGeoEval", url: "https://aclanthology.org/2026.acl-long.1867/" }
        ]
      },
      {
        id: "world",
        code: "04",
        diagram: "assets/images/research-world.svg",
        title: "世界模型与空间智能",
        titleEn: "World Models & Spatial Intelligence",
        summary:
          "机器人推动物体时，物体的材质、摆放方式和接触条件都会影响运动结果。我们研究如何用视觉、空间和交互信息预测动作的后果。当预测与观测出现偏差时，我们探索让智能体选择下一次交互，收集有助于解释偏差的证据，再检验模型能否适应新的环境。",
        note: "团队在三维场景构建、空间理解和视频运动感知方面已有相关工作。",
        representativeWorks: [
          { title: "CAST3D", url: "https://doi.org/10.1007/978-3-032-37038-9_25" },
          { title: "三维空间理解", url: "https://doi.org/10.1007/978-3-032-31397-3_29" },
          { title: "MHBench", url: "https://doi.org/10.1609/aaai.v39i4.32463" }
        ]
      },
      {
        id: "ai4science",
        code: "05",
        diagram: "assets/images/research-ai4science.svg",
        title: "AI+X",
        titleEn: "AI+X · AI for Science",
        summary:
          "面向生命科学与地球科学中的基础科学问题，与浙江大学药学院、地球科学学院合作开展虚拟细胞建模、城市人口流动反演、地学时空智能体与海岸带数字孪生研究。",
        subtracks: [
          {
            name: "生命科学与药学 · 虚拟细胞",
            description:
              "虚拟细胞是描述细胞状态及其变化的计算模型。我们与药学院合作研究单细胞响应预测，关注模型在一种细胞背景下学到的规律能否推广到其他背景。我们也探索科研智能体如何借助已有观测识别模型的预测偏差，并评估后续改进。",
            works: [{ title: "D²R²", url: "https://arxiv.org/abs/2608.15288" }]
          },
          {
            name: "地球科学 · 时空智能与海岸带数字孪生",
            description:
              "我们研究如何让模型理解地理位置、时间尺度和物理变量之间的关系。已有工作包括利用卫星影像估计城市区域间的人口流动，以及让多个智能体协作分析气象和海洋数据。面向海岸带，我们进一步探索如何把“台风路径改变时，海湾不同位置的水位会怎样变化”这类问题转化为物理模拟任务，再用实际观测检验推演结果。",
            works: [
              { title: "Imagery2Flow", url: "https://www.nature.com/articles/s41467-025-65373-z" },
              { title: "NetCDF 数据分析", url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81771" },
              { title: "时空智能体综述", url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81762" }
            ]
          }
        ]
      }
    ],
    grants: [
      {
        source: "国家自然科学基金重大项目相关课题",
        title: "时空智能的自主化服务"
      },
      {
        source: "科技创新 2030 重大项目相关课题",
        title: "人机协同的学习社群建构与支持技术"
      }
    ]
  },

  // 3. 团队教师与合作伙伴
  people: {
    faculty: [
      {
        name: "朱强",
        nameEn: "Qiang Zhu",
        role: "课题组负责人（PI）｜浙江大学人工智能学院教授、博士生导师",
        brief: "多模态大模型、自进化人工智能与跨学科应用",
        avatar: "assets/images/people/zhu-qiang.jpg",
        bio: "朱强现任浙江大学人工智能教育教学研究中心副主任。2007 年获加州大学圣塔芭芭拉分校博士学位，曾在该校、微软和三菱电气研究机构工作，并参与创办人工智能企业。他主要研究多模态大模型、自进化人工智能及其跨学科应用，近期关注智能体如何利用反馈持续改进，以及这些方法在地球科学、生物医药和教育等领域的应用。",
        projectsNote:
          "主持或参与的科研项目包括国家自然科学基金重大项目相关课题“时空智能的自主化服务”和科技创新 2030 重大项目相关课题“人机协同的学习社群建构与支持技术”。",
        links: [
          { label: "个人主页", url: "https://person.zju.edu.cn/zhuq" },
          { label: "zhuq@zju.edu.cn", url: "mailto:zhuq@zju.edu.cn" }
        ]
      },
      {
        name: "孔鸣",
        nameEn: "Ming Kong",
        role: "课题组联合负责人（Co-PI）｜浙江大学地球科学学院百人计划研究员、博导",
        brief: "地学人工智能、时空智能体与三维场景理解",
        avatar: "",
        bio: "孔鸣主要研究遥感与地理信息系统、地学人工智能，关注多模态大模型和智能体如何理解地理空间、分析时空数据。他参与了城市尺度地理推理基准 UrbanGeoEval 的研究，并与合作者研究如何让智能体识别地学数据中的变量、坐标和维度，根据自然语言问题完成分析。他的研究也涉及视频中的运动理解和三维场景表示。",
        links: [
          { label: "个人主页", url: "https://person.zju.edu.cn/kongming" },
          { label: "zjukongming@zju.edu.cn", url: "mailto:zjukongming@zju.edu.cn" },
          { label: "UrbanGeoEval", url: "https://aclanthology.org/2026.acl-long.1867/" },
          { label: "时空智能体综述", url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81762" },
          { label: "MHBench", url: "https://doi.org/10.1609/aaai.v39i4.32463" }
        ]
      },
      {
        name: "刘洁",
        nameEn: "Jie Liu",
        role: "课题组联合负责人（Co-PI）｜浙江大学人工智能学院百人计划研究员",
        brief: "AI+X、虚拟细胞与多模态智能体",
        avatar: "assets/images/people/liu-jie.jpg",
        bio: "刘洁于 2025 年获香港城市大学博士学位，博士期间研究医学影像分析模型在不同数据和场景下的泛化能力。近期研究涉及科学智能、虚拟细胞和多模态智能体，具体工作包括预测单细胞响应、校准医学视觉问答模型的置信度，以及评测开放式推理中的因果解释。",
        links: [
          { label: "Google Scholar", url: "https://scholar.google.com/citations?user=k05bkIEAAAAJ&hl=zh-CN" },
          { label: "香港城市大学学术档案", url: "https://scholars.cityu.edu.hk/en/persons/jliu288/" },
          { label: "liujie.jay98@gmail.com", url: "mailto:liujie.jay98@gmail.com" },
          { label: "D²R²", url: "https://arxiv.org/abs/2608.15288" },
          { label: "CARE", url: "https://doi.org/10.1007/978-3-032-38059-3_7" }
        ]
      }
    ],
    staff: [
      {
        name: "沈超权",
        role: "人工智能学院老师",
        duty: "产学研与横向项目",
        avatar: "assets/images/people/shen-chaoquan.jpg"
      },
      {
        name: "张丁元",
        role: "人工智能学院技术工程师",
        duty: "系统研发与横向项目",
        team: "橙队",
        avatar: "assets/images/people/zhang-dingyuan.jpg"
      },
      {
        name: "董梦莎",
        role: "行政老师",
        duty: "入学、中期答辩、毕业等教务",
        email: "dongms@zju.edu.cn",
        avatar: "assets/images/people/dong-mengsha.jpg"
      },
      {
        name: "莫袁炎",
        role: "科研助理",
        duty: "科研辅助与行政财务",
        email: "moyy@zju.edu.cn",
        avatar: "assets/images/people/mo-yuanyan.jpg"
      }
    ],
    teamSummary:
      "课题组汇集了人工智能、地球科学与生命科学等学科的教师、工程师、博硕士研究生及科研实习生，现有 30 余名在读与在研成员。",
    phdStudents: [
      { name: "秦皓", grade: "2023 级博士", team: "黄队", focus: "三维视觉 · 3D Gaussian 编辑", edu: "山东大学（本硕）", avatar: "assets/images/people/qin-hao.jpg" },
      { name: "林特思", grade: "2023 级博士", team: "", focus: "AI+GIS · 三维场景重建", edu: "浙江大学（本科）", avatar: "" },
      { name: "齐秋逸", grade: "2024 级博士", team: "蓝队", focus: "强化学习 · Agentic RAG", edu: "电子科技大学（本科）", avatar: "assets/images/people/qi-qiuyi.jpg" },
      { name: "陈露元", grade: "2025 级博士", team: "绿队", focus: "AI+GIS · 多模态与三维理解", edu: "北京邮电大学（本科）/ 北京信息科技大学（硕士）", avatar: "assets/images/people/chen-luyuan.jpg" },
      { name: "杜越天", grade: "2026 级博士", team: "红队", focus: "多模态置信度校准 · AI4Science", edu: "浙江大学（本硕）", avatar: "assets/images/people/du-yuetian.jpg" },
      { name: "王宇城", grade: "2026 级博士", team: "红队", focus: "反事实推理 · 可信评测", edu: "西安电子科技大学（本科）", avatar: "assets/images/people/wang-yucheng.jpg" },
      { name: "励镇泽", grade: "2026 级博士", team: "橙队", focus: "数据合成 · 智能体系统", edu: "浙江大学（本科）", avatar: "assets/images/people/li-zhenze.jpg" },
      { name: "吴昊宸", grade: "2027 级博士（拟入学）", team: "红队", focus: "可信评测与智能体推理", edu: "北京大学（本科）", avatar: "assets/images/people/wu-haochen.jpg" },
      { name: "仇科文", grade: "2027 级博士（拟入学）", team: "红队", focus: "智能体与多模态推理", edu: "南开大学（本科）", avatar: "assets/images/people/qiu-kewen.jpg" },
      { name: "徐兴国", grade: "2027 级博士（拟入学）", team: "黄队", focus: "大模型与多模态智能体", edu: "辽宁工程技术大学（本科）/ 大连理工大学（硕士）", avatar: "assets/images/people/xu-xingguo.jpg" }
    ],
    masterStudents: [
      { name: "王萌", grade: "2024 级硕士", team: "橙队", focus: "数据智能 · 三维编辑", edu: "中南大学（本科）", avatar: "" },
      { name: "章军豪", grade: "2024 级硕士", team: "", focus: "MoE 训练优化 · 视觉推理", edu: "福建师范大学（本科）", avatar: "" },
      { name: "张立冬", grade: "2025 级硕士", team: "绿队", focus: "AI+GIS · 多智能体协作", edu: "浙江大学（本科）", avatar: "assets/images/people/zhang-lidong.jpg" },
      { name: "陶和", grade: "2025 级硕士", team: "绿队", focus: "AI+GIS · 三维空间理解", edu: "浙江大学（本科）", avatar: "assets/images/people/tao-he.jpg" },
      { name: "范宁涵", grade: "2025 级硕士", team: "黄队", focus: "AI4Science · 虚拟细胞", edu: "厦门大学（本科）", avatar: "assets/images/people/fan-ninghan.jpg" },
      { name: "包牧天", grade: "2025 级硕士", team: "蓝队", focus: "主动提问 · 地理空间推理", edu: "浙江大学（本科）", avatar: "assets/images/people/bao-mutian.jpg" },
      { name: "张容语", grade: "2025 级硕士", team: "蓝队", focus: "对话主动澄清 · 多模态评测", edu: "山东大学（本科）", avatar: "assets/images/people/zhang-rongyu.jpg" },
      { name: "孙宇恺", grade: "2026 级硕士", team: "蓝队", focus: "三维资产生成与编辑", edu: "浙江大学（本科）", avatar: "assets/images/people/sun-yukai.jpg" },
      { name: "魏明玮", grade: "2026 级硕士", team: "绿队", focus: "智能体三维场景编辑", edu: "南京大学（本科）", avatar: "assets/images/people/wei-mingwei.jpg" },
      { name: "刘淇", grade: "2026 级硕士", team: "蓝队", focus: "单细胞扰动预测 · AI4Science", edu: "大连理工大学（本科）", avatar: "assets/images/people/liu-qi.jpg" },
      { name: "徐贺", grade: "2027 级硕士（拟入学）", team: "红队", focus: "对话智能体 · 主动提问", edu: "浙江大学（本科）", avatar: "assets/images/people/xu-he.jpg" },
      { name: "梁灿", grade: "2027 级硕士（拟入学）", team: "红队", focus: "智能体与可信评测", edu: "中南大学（本科）", avatar: "assets/images/people/liang-can.jpg" },
      { name: "陈海滨", grade: "2027 级硕士（拟入学）", team: "绿队", focus: "多智能体与时空智能", edu: "武汉大学（本科）", avatar: "assets/images/people/chen-haibin.jpg" },
      { name: "徐凯哲", grade: "2027 级硕士（拟入学）", team: "橙队", focus: "数据智能与系统应用", edu: "吉林大学（本科）", avatar: "assets/images/people/xu-kaizhe.jpg" },
      { name: "叶晨宇", grade: "2027 级硕士（拟入学）", team: "", focus: "智能体与多模态研究", edu: "浙江大学（本科）", avatar: "assets/images/people/ye-chenyu.jpg" }
    ],
    interns: [
      { name: "王嘉木", grade: "科研实习生", team: "蓝队", focus: "智能体推理与强化学习", edu: "浙江大学（本科）/ 卡耐基梅隆大学（硕士）", avatar: "assets/images/people/wang-jiamu.jpg" },
      { name: "吴灿浩", grade: "项目实习生", team: "橙队", focus: "工程系统与横向研发", edu: "杭州电子科技大学（本科）", avatar: "assets/images/people/wu-canhao.jpg" },
      { name: "谢董毅", grade: "课题组成员", team: "绿队", focus: "多智能体与时空智能", edu: "", avatar: "" },
      { name: "朱许诺", grade: "课题组成员", team: "红队", focus: "AI4Science · 虚拟细胞", edu: "", avatar: "" },
      { name: "陈思远", grade: "课题组成员", team: "红队", focus: "多模态与可信评测", edu: "", avatar: "" },
      { name: "朱晟睿", grade: "课题组成员", team: "蓝队", focus: "智能体与强化学习", edu: "", avatar: "" },
      { name: "陈德继", grade: "课题组成员", team: "蓝队", focus: "智能体与强化学习", edu: "", avatar: "" },
      { name: "徐浩博", grade: "课题组成员", team: "黄队", focus: "三维视觉与遥感重建", edu: "", avatar: "" },
      { name: "刘天伊", grade: "课题组成员", team: "橙队", focus: "数据智能与工程应用", edu: "", avatar: "" },
      { name: "全炳旭", grade: "课题组成员", team: "橙队", focus: "数据智能与工程应用", edu: "", avatar: "" }
    ],
    alumni: [
      { name: "黄靖", degree: "2022 级博士", destination: "蚂蚁集团", team: "绿队" },
      { name: "梁恬", degree: "2022 级博士", destination: "华为" },
      { name: "曾宪周", degree: "2022 级硕士", destination: "蚂蚁集团" },
      { name: "何文睿", degree: "2022 级硕士", destination: "重发置业管理公司" },
      { name: "胡占斌", degree: "2022 级硕士", destination: "绰瑞私募量化研究" },
      { name: "赵卓然", degree: "2023 级硕士", destination: "蚂蚁集团" },
      { name: "陈啸", degree: "2023 级硕士", destination: "中国移动" }
    ],
    students: [],
    campusPartners: [
      {
        name: "浙江大学药学院 · 周展老师课题组（ZJUPGX）",
        logo: "assets/logos/zju.svg",
        lead: "周展（Zhan Zhou）｜浙江大学药学院副教授、博士生导师",
        description:
          "其团队研究药物基因组学与精准医学，结合多组学数据、人工智能和生物技术开展虚拟细胞建模等研究。双方合作的 D²R² 关注单细胞响应预测，CARE 则研究医学图像问答中模型的置信度能否反映答案的可靠程度。",
        links: [
          { label: "周展老师主页", url: "https://person.zju.edu.cn/zhanzhou" },
          { label: "课题组主页", url: "https://pgx.zju.edu.cn/index.html" },
          { label: "D²R²", url: "https://arxiv.org/abs/2608.15288" },
          { label: "CARE", url: "https://doi.org/10.1007/978-3-032-38059-3_7" }
        ]
      },
      {
        name: "浙江大学地球科学学院 · 张丰老师课题组",
        logo: "assets/logos/zju.svg",
        lead: "张丰（Feng Zhang）｜浙江大学地球科学学院教授、博士生导师",
        description:
          "研究方向包括时空基础模型、城市智能计算、智能遥感与灾害应用。双方合作研究如何从卫星影像估计城市人口流动，如何结合遥感和社会感知数据描述出行联系，以及如何用多智能体分析气象、海洋等领域的时空数据。",
        links: [
          { label: "张丰老师主页", url: "https://person.zju.edu.cn/0007304" },
          { label: "卫星影像与人口流动", url: "https://www.nature.com/articles/s41467-025-65373-z" },
          { label: "多模态人流建模", url: "https://doi.org/10.1016/j.isprsjprs.2026.06.006" },
          { label: "地学数据分析", url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81771" }
        ]
      }
    ],
    industryPartners: [
      {
        name: "蚂蚁集团",
        logo: "assets/logos/antgroup-lockup.svg",
        url: "https://www.antgroup.com/"
      },
      {
        name: "华为",
        logo: "assets/logos/huawei-lockup.svg",
        url: "https://www.huawei.com/cn/"
      },
      {
        name: "阿里巴巴千问",
        logo: "assets/logos/qwen-lockup.svg",
        url: "https://qwen.ai/"
      },
      {
        name: "百度",
        logo: "assets/logos/baidu-lockup.svg",
        url: "https://www.baidu.com/"
      },
      {
        name: "OPPO",
        logo: "assets/logos/oppo.svg",
        url: "https://www.oppo.com/",
        wordmarkOnly: true
      }
    ],
    jointHighlights: {
      description:
        "课题组与蚂蚁集团研究人员共同发表了关于主动提问、检索决策和智能体训练的论文。与阿里巴巴研究人员的合著工作涉及多模态置信度和开放式反事实推理，相关代码与评测资源已公开。",
      links: [
        { label: "主动提问 (EMNLP 2026)", url: "https://aclanthology.org/2026.emnlp-main.1370/" },
        { label: "MetaRAG (EMNLP 2026)", url: "https://aclanthology.org/2026.emnlp-main.461/" },
        { label: "STAPO (ACL 2026)", url: "https://aclanthology.org/2026.acl-long.1308/" },
        { label: "CA-TTS 代码", url: "https://github.com/alibaba/CA-TTS" },
        { label: "WhatIfBench 代码与数据", url: "https://github.com/zju-gt/WhatIfBench" }
      ]
    }
  },

  // 4. 新闻动态（全部 12 条）
  news: [
    {
      id: "news-2026-12-04",
      date: "2026-12-04",
      dateCompact: "2026.12.04",
      dateLabel: "2026 年 12 月 4 日",
      category: "paper",
      title: "《时空信息学报》在线刊载两项地学智能体研究",
      summary:
        "课题组与张丰老师等合作者梳理了时空智能体的研究进展。在另一项研究中，团队让多个智能体协作分析 NetCDF 数据，在 54 项分级测试任务中取得了 94.4% 的任务完成准确率。",
      links: [
        { label: "综述", url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81762" },
        { label: "研究论文", url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81771" }
      ]
    },
    {
      id: "news-2026-11",
      date: "2026-11",
      dateCompact: "2026.11",
      dateLabel: "2026 年 11 月",
      category: "release",
      title: "WhatIfBench 开放评测代码",
      summary:
        "团队公开了 WhatIfBench 与 PRISM 的评测脚本。研究者可以使用 220 道开放式反事实问题，检查模型回答中的因果衔接和解释是否充分。",
      links: [
        { label: "代码", url: "https://github.com/zju-gt/WhatIfBench" },
        { label: "数据集", url: "https://huggingface.co/datasets/zju-gt/WhatIfBench" }
      ]
    },
    {
      id: "news-2026-10-26",
      date: "2026-10-26",
      dateCompact: "2026.10.26",
      dateLabel: "2026 年 10 月 26 日",
      category: "recruit",
      title: "MetaMind 发布科研助理招聘公告",
      summary:
        "浙江大学发布面向人工智能学院朱强教授课题组的科研助理岗位公告，招聘 1 人。岗位要求和申请时间见校方公告。",
      links: [
        {
          label: "招聘公告",
          url: "https://ehr.zju.edu.cn/vuejs/recruitment/position-detail.htm?id=N1880101077086373063"
        }
      ]
    },
    {
      id: "news-2026-10",
      date: "2026-10",
      dateCompact: "2026.10",
      dateLabel: "2026 年 10 月",
      category: "paper",
      title: "三项研究发表于 EMNLP 2026 主会及 Findings",
      summary:
        "主会论文分别研究模型何时应主动追问、何时可结束检索并给出回答。Findings 论文提出 WhatIfBench，评测开放式反事实推理。",
      links: [
        { label: "主动提问", url: "https://aclanthology.org/2026.emnlp-main.1370/" },
        { label: "MetaRAG", url: "https://aclanthology.org/2026.emnlp-main.461/" },
        { label: "WhatIfBench", url: "https://aclanthology.org/2026.findings-emnlp.807/" }
      ]
    },
    {
      id: "news-2026-09-22",
      date: "2026-09-22",
      dateCompact: "2026.09.22",
      dateLabel: "2026 年 9 月 22 日",
      category: "paper",
      title: "医学视觉问答研究 CARE 在线发表",
      summary:
        "团队与周展老师等合作者研究如何让模型报告的置信度更贴近回答的实际正确率。论文收录于 MICCAI 2026。",
      links: [
        { label: "论文", url: "https://doi.org/10.1007/978-3-032-38059-3_7" },
        { label: "代码", url: "https://github.com/anotherbricki/CARE" }
      ]
    },
    {
      id: "news-2026-09",
      date: "2026-09",
      dateCompact: "2026.09",
      dateLabel: "2026 年 9 月",
      category: "paper",
      title: "三项研究收录于 ECCV 2026",
      summary:
        "CAST3D 和 AGE 分别研究由二维素材构建三维场景、用智能体编辑三维场景。另一项工作探索如何针对长视频理解任务动态组织多个智能体。",
      links: [
        { label: "CAST3D", url: "https://doi.org/10.1007/978-3-032-37038-9_25" },
        { label: "AGE", url: "https://doi.org/10.1007/978-3-032-37553-7_13" },
        { label: "长视频理解", url: "https://doi.org/10.1007/978-3-032-36987-1_30" }
      ]
    },
    {
      id: "news-2026-08-15",
      date: "2026-08-15",
      dateCompact: "2026.08.15",
      dateLabel: "2026 年 8 月 15 日",
      category: "paper",
      title: "虚拟细胞合作研究 D²R² 公开预印本",
      summary: "团队与浙江大学药学院周展老师课题组合作，研究单细胞在不同条件下的响应预测。",
      links: [{ label: "预印本", url: "https://arxiv.org/abs/2608.15288" }]
    },
    {
      id: "news-2026-07-icme",
      date: "2026-07",
      dateCompact: "2026.07",
      dateLabel: "2026 年 7 月",
      category: "award",
      title: "视觉空间推理论文获 IEEE ICME 2026 Best Paper Award Runner-up",
      summary:
        "Jing Huang、Junhao Zhang 等人的工作研究如何让模型在视觉空间推理中发现并修正自己的错误。",
      links: [
        { label: "大会获奖名单", url: "https://2026.ieeeicme.org/awards/" },
        { label: "论文", url: "https://doi.org/10.1109/icme66108.2026.11792007" }
      ]
    },
    {
      id: "news-2026-07-icml",
      date: "2026-07",
      dateCompact: "2026.07",
      dateLabel: "2026 年 7 月",
      category: "paper",
      title: "MAS-Architect 和 UCPO 发表于 ICML 2026",
      summary: "两项工作分别研究多智能体协作结构的自动设计，以及如何利用不确定性改进策略优化。",
      links: [
        { label: "MAS-Architect", url: "https://proceedings.mlr.press/v306/huang26by.html" },
        { label: "UCPO", url: "https://proceedings.mlr.press/v306/zeng26i.html" }
      ]
    },
    {
      id: "news-2026-07-acl",
      date: "2026-07",
      dateCompact: "2026.07",
      dateLabel: "2026 年 7 月",
      category: "paper",
      title: "城市地理推理与智能体训练研究发表于 ACL 2026 主会及 Findings",
      summary:
        "主会论文 UrbanGeoEval 利用覆盖六大洲 18 座城市的知识测试，结合空间推理任务，考察模型记得哪些地理事实、能否据此推理。另一篇主会论文 STAPO 研究长程任务中的训练轨迹选择。Findings 论文 CARL 研究如何让模型在规划中遵守多项约束。",
      links: [
        { label: "UrbanGeoEval 及数据", url: "https://github.com/mtskyyy/UrbanGeoEval" },
        { label: "STAPO", url: "https://aclanthology.org/2026.acl-long.1308/" },
        { label: "CARL", url: "https://aclanthology.org/2026.findings-acl.1069/" }
      ]
    },
    {
      id: "news-2026-06",
      date: "2026-06",
      dateCompact: "2026.06",
      dateLabel: "2026 年 6 月",
      category: "paper",
      title: "两项多模态研究发表于 CVPR 2026",
      summary:
        "META 研究长视频理解中的工具调用。另一项工作分析视觉感知、模型置信度与回答正确率之间的关系，作者提供了 CA-TTS 的公开实现。",
      links: [
        {
          label: "META",
          url: "https://openaccess.thecvf.com/content/CVPR2026/html/Huang_META_Meta_Evolution_of_Tool_Trajectory_Adaptation_for_Long-Video_Understanding_CVPR_2026_paper.html"
        },
        {
          label: "论文",
          url: "https://openaccess.thecvf.com/content/CVPR2026/html/Du_Linking_Perception_Confidence_and_Accuracy_in_MLLMs_CVPR_2026_paper.html"
        },
        { label: "代码", url: "https://github.com/alibaba/CA-TTS" }
      ]
    },
    {
      id: "news-2025-11-24",
      date: "2025-11-24",
      dateCompact: "2025.11.24",
      dateLabel: "2025 年 11 月 24 日",
      category: "paper",
      title: "城市人口流动研究发表于《Nature Communications》",
      summary:
        "团队与张丰老师等合作者提出 Imagery2Flow，利用卫星影像预测城市不同区域间的人口流动，为出行观测数据有限的地区提供估计方法。",
      links: [{ label: "论文", url: "https://www.nature.com/articles/s41467-025-65373-z" }]
    }
  ],

  // 5. 论文目录（完整收录 64 条）
  publicationsNote:
    "收录朱强教授个人主页「学术成果」栏所载论文，涵盖课题组近年研究及早期个人工作。会议论文按会议年份排序，期刊论文按正式出版年份排序，网络首发论文按上线年份排序，作者依原文署名顺序排列。",
  publications: [
    // --- AAAI 2027 (2) ---
    {
      id: "pub-2027-mosp",
      year: 2027,
      yearGroup: "AAAI 2027",
      era: "recent",
      venue: "AAAI",
      venueShort: "AAAI 2027",
      venueNote: "",
      title: "MoSP: Mixture of Internalized Skill Policies for LLM Agents",
      authors: "Lidong Zhang, He Tao, Jing Huang, Jie Liu, Ming Kong, Xiao Xu, Xingzhong Xu, Yadong Li, Qiang Zhu.",
      url: "https://person.zju.edu.cn/zhuq",
      urlLabel: "主页记录",
      topicId: "agentic",
      selected: false
    },
    {
      id: "pub-2027-d2r2",
      year: 2027,
      yearGroup: "AAAI 2027",
      era: "recent",
      venue: "AAAI",
      venueShort: "AAAI 2027",
      venueNote: "预印本已公开",
      title: "D²R²: Discrete Diffusion with Regulation Reinforcement for Single-Cell Perturbation Prediction",
      authors:
        "Ninghan Fan, Qi Liu, Xunuo Zhu, Yukai Sun, Luyuan Chen, Xuheng Zhou, Yuetian Du, Ming Kong, Xiaojun Zhu, Jie Liu, Zhan Zhou, Qiang Zhu.",
      url: "https://arxiv.org/abs/2608.15288",
      urlLabel: "预印本",
      topicId: "ai4science",
      selected: true,
      figure: "assets/images/papers/pub-2027-d2r2.png"
    },

    // --- 2026 (26) ---
    {
      id: "pub-2026-metarag",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "EMNLP 主会",
      venueShort: "EMNLP 2026",
      venueNote: "",
      title: "MetaRAG: Belief-Action Aligned Policy Optimization for Agentic RAG",
      authors: "Qiuyi Qi, Tian Liang, Jiamu Wang, Jinjian Zhang, Wei Zhou, Pengcheng Zhu, Linjian Mo, Ming Kong, Jie Liu, Qiang Zhu.",
      url: "https://aclanthology.org/2026.emnlp-main.461/",
      topicId: "agentic",
      selected: true,
      figure: "assets/images/papers/pub-2026-metarag.png"
    },
    {
      id: "pub-2026-ask-wisely",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "EMNLP 主会",
      venueShort: "EMNLP 2026",
      venueNote: "",
      title: "Don’t Guess, Ask Wisely: Benchmarking and Training Proactive Elicitation in Open-Domain LLM Conversations",
      authors:
        "Rongyu Zhang, Mutian Bao, Jinjian Zhang, Yuetian Du, He Xu, Wei Zhou, Xiaojun Zhu, Ming Kong, Jie Liu, Linjian Mo, Qiang Zhu.",
      url: "https://aclanthology.org/2026.emnlp-main.1370/",
      topicId: "agentic",
      selected: true,
      figure: "assets/images/papers/pub-2026-ask-wisely.png"
    },
    {
      id: "pub-2026-whatifbench",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "Findings of EMNLP",
      venueShort: "EMNLP Findings 2026",
      venueNote: "",
      title: "The Illusion of What If: Evaluating the Breakdown of Counterfactual Reasoning in LLMs",
      authors:
        "Yucheng Wang, Yuetian Du, Zhengyi Liu, Rongyu Zhang, Bing Zhao, Boyu Yang, Ming Kong, Lin Qu, Hu Wei, Jie Liu, Qiang Zhu.",
      url: "https://aclanthology.org/2026.findings-emnlp.807/",
      codeUrl: "https://github.com/zju-gt/WhatIfBench",
      datasetUrl: "https://huggingface.co/datasets/zju-gt/WhatIfBench",
      topicId: "dcai",
      selected: true,
      figure: "assets/images/papers/pub-2026-whatifbench.png"
    },
    {
      id: "pub-2026-cast3d",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ECCV",
      venueShort: "ECCV 2026",
      venueNote: "",
      title: "CAST3D: Customizing Arbitrary 2D Assets into 3D World",
      authors: "Yukai Sun, Hao Qin, Ming Kong, Luyuan Chen, Zhijie Xu, Jinjian Zhang, Jie Liu, Feng Zhang, Qiang Zhu.",
      url: "https://doi.org/10.1007/978-3-032-37038-9_25",
      topicId: "world",
      selected: true,
      figure: "assets/images/papers/pub-2026-cast3d.png"
    },
    {
      id: "pub-2026-dynamic-mas",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ECCV",
      venueShort: "ECCV 2026",
      venueNote: "",
      title: "Towards Effective Long Video Understanding: Dynamic MAS Construction via Meta-Agent",
      authors: "Jing Huang, Lidong Zhang, Yadong Li, Xingzhong Xu, Siye Chen, Jie Liu, Ming Kong, Qiang Zhu.",
      url: "https://doi.org/10.1007/978-3-032-36987-1_30",
      topicId: "agentic",
      selected: false
    },
    {
      id: "pub-2026-age",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ECCV",
      venueShort: "ECCV 2026",
      venueNote: "",
      title: "AGE: Agentic Gaussian Editing in 3D Scenarios",
      authors: "Hao Qin, Tesi Lin, Mingwei Wei, Yukai Sun, Mengxu Lu, Ming Kong, Qiang Zhu.",
      url: "https://doi.org/10.1007/978-3-032-37553-7_13",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2026-care",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "MICCAI",
      venueShort: "MICCAI 2026",
      venueNote: "",
      title: "CARE: Confidence-Aware Reasoning for Reliable Medical VQA",
      authors:
        "Yuetian Du, Yucheng Wang, Zhenyuan Chen, Luyuan Chen, Rongyu Zhang, Jinjian Zhang, Wei Zhou, Zhijie Xu, Ming Kong, Zhan Zhou, Jie Liu, Qiang Zhu.",
      url: "https://doi.org/10.1007/978-3-032-38059-3_7",
      codeUrl: "https://github.com/anotherbricki/CARE",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2026-icpr-3d",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ICPR",
      venueShort: "ICPR 2026",
      venueNote: "",
      title: "Demystifying 3D Spatial Awareness via LLM Router",
      authors: "He Tao, Lidong Zhang, Luyuan Chen, Tesi Lin, Hao Qin, Jinjian Zhang, Ming Kong, Qiang Zhu, Feng Zhang.",
      url: "https://doi.org/10.1007/978-3-032-31397-3_29",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2026-mas-architect",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ICML",
      venueShort: "ICML 2026",
      venueNote: "",
      title: "MAS-Architect: Declarative Multi-Agent System Design via Separation of Concerns",
      authors: "Jing Huang, Lidong Zhang, Mutian Bao, Yadong Li, Xingzhong Xu, Jinjian Zhang, Jie Liu, Ming Kong, Qiang Zhu.",
      url: "https://proceedings.mlr.press/v306/huang26by.html",
      topicId: "agentic",
      selected: false
    },
    {
      id: "pub-2026-ucpo",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ICML",
      venueShort: "ICML 2026",
      venueNote: "",
      title: "UCPO: Uncertainty-Aware Policy Optimization",
      authors:
        "Xianzhou Zeng, Jing Huang, Chunmei Xie, Gongrui Nan, Siye Chen, Mengyu Lu, Weiqi Xiong, Qixuan Zhou, Junhao Zhang, Qiang Zhu, Yadong Li, Xingzhong Xu.",
      url: "https://proceedings.mlr.press/v306/zeng26i.html",
      topicId: "rsi",
      selected: false
    },
    {
      id: "pub-2026-urbangeoeval",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ACL 主会",
      venueShort: "ACL 2026",
      venueNote: "",
      title: "UrbanGeoEval: A City-Scale Benchmark for Evaluating Large Language Models in Geospatial Reasoning",
      authors: "Mutian Bao, Qiuyi Qi, Tian Liang, Jinjian Zhang, Wei Zhou, Ming Kong, Linjian Mo, Qiang Zhu.",
      url: "https://aclanthology.org/2026.acl-long.1867/",
      codeUrl: "https://github.com/mtskyyy/UrbanGeoEval",
      topicId: "dcai",
      selected: false
    },
    {
      id: "pub-2026-stapo",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ACL 主会",
      venueShort: "ACL 2026",
      venueNote: "",
      title: "STAPO: Selective Trajectory-Aware Policy Optimization for LLM Agent Training",
      authors: "Qiuyi Qi, Tian Liang, Mutian Bao, Jinjian Zhang, Dongnan Liu, Wei Zhou, Linjian Mo, Ming Kong, Jie Liu, Feng Zhang, Qiang Zhu.",
      url: "https://aclanthology.org/2026.acl-long.1308/",
      topicId: "rsi",
      selected: true,
      figure: "assets/images/papers/pub-2026-stapo.png"
    },
    {
      id: "pub-2026-carl",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "Findings of ACL",
      venueShort: "ACL Findings 2026",
      venueNote: "",
      title: "CARL: Constraint-Aware Reinforcement Learning for Planning with LLMs",
      authors:
        "Qiuyi Qi, Jinjian Zhang, Mutian Bao, Tian Liang, Guocong Li, Dongnan Liu, Wei Zhou, Jie Liu, Ming Kong, Linjian Mo, Feng Zhang, Qiang Zhu.",
      url: "https://aclanthology.org/2026.findings-acl.1069/",
      topicId: "rsi",
      selected: false
    },
    {
      id: "pub-2026-icme-best",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ICME",
      venueShort: "ICME 2026",
      venueNote: "Best Paper Award Runner-up",
      title: "Self-Corrective Reinforcement Fine-Tuning for Visual-spatial Reasoning",
      authors:
        "Jing Huang, Junhao Zhang, Xianzhou Zeng, Tian Liang, Jiamu Wang, Zhijie Xu, Ming Kong, Siye Chen, Yadong Li, Xingzhong Xu, Qiang Zhu.",
      url: "https://doi.org/10.1109/icme66108.2026.11792007",
      topicId: "rsi",
      selected: true,
      figure: "assets/images/papers/pub-2026-icme-best.svg"
    },
    {
      id: "pub-2026-icme-video",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ICME",
      venueShort: "ICME 2026",
      venueNote: "",
      title: "Efficient Long Video Understanding by Incentivizing Models to Use Tools",
      authors:
        "Jing Huang, Junhao Zhang, Rongyu Zhang, Tesi Lin, Jiamu Wang, Xianzhou Zeng, Siye Chen, Yadong Li, Xingzhong Xu, Ming Kong, Zhenhong Du, Qiang Zhu.",
      url: "https://doi.org/10.1109/icme66108.2026.11790718",
      topicId: "rsi",
      selected: false
    },
    {
      id: "pub-2026-meta",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "CVPR",
      venueShort: "CVPR 2026",
      venueNote: "",
      title: "META: Meta Evolution of Tool Trajectory Adaptation for Long-Video Understanding",
      authors: "Jing Huang, Luyuan Chen, Zhijie Xu, Yadong Li, Xingzhong Xu, Siye Chen, Jie Liu, Ming Kong, Qiang Zhu.",
      url: "https://openaccess.thecvf.com/content/CVPR2026/html/Huang_META_Meta_Evolution_of_Tool_Trajectory_Adaptation_for_Long-Video_Understanding_CVPR_2026_paper.html",
      topicId: "rsi",
      selected: false
    },
    {
      id: "pub-2026-cats",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "CVPR",
      venueShort: "CVPR 2026",
      venueNote: "",
      title: "Linking Perception, Confidence and Accuracy in MLLMs",
      authors: "Yuetian Du, Yucheng Wang, Rongyu Zhang, Zhijie Xu, Boyu Yang, Ming Kong, Jie Liu, Qiang Zhu.",
      url: "https://openaccess.thecvf.com/content/CVPR2026/html/Du_Linking_Perception_Confidence_and_Accuracy_in_MLLMs_CVPR_2026_paper.html",
      codeUrl: "https://github.com/alibaba/CA-TTS",
      topicId: "dcai",
      selected: false
    },
    {
      id: "pub-2026-ngs-marker",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ICLR",
      venueShort: "ICLR 2026",
      venueNote: "",
      title: "NGS-Marker: Robust Native Watermarking for 3D Gaussian Splatting",
      authors: "Hao Qin, Yukai Sun, Luyuan Chen, Mengxu Lu, Feng Zhang, Ming Kong, Zhenhong Du, Qiang Zhu.",
      url: "https://openreview.net/forum?id=yli4zJhJB0",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2026-variation-3d",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ICLR",
      venueShort: "ICLR 2026",
      venueNote: "",
      title: "Variation-aware Flexible 3D Gaussian Editing",
      authors: "Hao Qin, Yukai Sun, Meng Wang, Ming Kong, Mengxu Lu, Qiang Zhu.",
      url: "https://openreview.net/forum?id=N8PDzscNhg",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2026-netcdf",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "《时空信息学报》",
      venueShort: "时空信息学报 2026",
      venueNote: "网络首发",
      title: "面向自描述时空数据的多智能体协同分析方法研究：以 NetCDF 数据为例",
      authors: "何语涵，胡林舒，蓝青，李然，孔鸣，张丰，朱强。",
      url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81771",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2026-spatiotemporal-survey",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "《时空信息学报》",
      venueShort: "时空信息学报 2026",
      venueNote: "",
      title: "大模型驱动的时空智能体研究进展与未来展望",
      authors: "周邵琦，孔鸣，胡林舒，李然，张丰，朱强。",
      url: "https://skxxxb.geores.com.cn/CN/abstract/article/2097-3012/81762",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2026-isprs-mobility",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "ISPRS Journal of Photogrammetry and Remote Sensing",
      venueShort: "ISPRS P&RS 2026",
      venueNote: "",
      title: "Multimodal flow matching for large-scale human mobility flow generation using satellite imagery and social sensing data",
      authors: "Yichen Xu, Yusen Hu, Song Gao, Qiang Zhu, Feng Zhang.",
      url: "https://doi.org/10.1016/j.isprsjprs.2026.06.006",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2026-jstars-3dgs",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing",
      venueShort: "IEEE JSTARS 2026",
      venueNote: "",
      title: "3D Gaussian Splatting Reconstruction of Large-Scale Scenes From Multiview UAV Imagery With Semantic and Geometric Constraints",
      authors: "Enjie Wang, Tesi Lin, Zhenyuan Chen, Haobo Xu, Ming Kong, Qiang Zhu, Feng Zhang.",
      url: "https://doi.org/10.1109/jstars.2026.3702053",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2026-fundamental-research",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "Fundamental Research",
      venueShort: "Fundamental Research 2026",
      venueNote: "",
      title: "A perspective on hybrid intelligent computing for geospatial science",
      authors: "Zhilin Li, Jun Chen, Tinghua Ai, Li Yan, Wanzeng Liu, Qiang Zhu, Jingxiang Gao, Li Shen, Tian Lan, Zhu Xu.",
      url: "https://doi.org/10.1016/j.fmre.2026.04.018",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2026-tmm-distill",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "IEEE Transactions on Multimedia",
      venueShort: "IEEE TMM 2026",
      venueNote: "",
      title: "Distilling Multi-view Diffusion Models into 3D Generators",
      authors: "Hao Qin, Luyuan Chen, Ming Kong, Mengxu Lu, Qiang Zhu.",
      url: "https://doi.org/10.1109/tmm.2026.3716753",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2026-tmm-rewind",
      year: 2026,
      yearGroup: "2026",
      era: "recent",
      venue: "IEEE Transactions on Multimedia",
      venueShort: "IEEE TMM 2026",
      venueNote: "",
      title: "Rewind-Augmented Generation for Long Video Understanding",
      authors: "Jing Huang, Luyuan Chen, Tian Liang, Xianzhou Zeng, Ming Kong, Yadong Li, Qiang Zhu.",
      url: "https://doi.org/10.1109/tmm.2026.3679059",
      topicId: "rsi",
      selected: false
    },

    // --- 2025 (9) ---
    {
      id: "pub-2025-nature-comm",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "Nature Communications",
      venueShort: "Nature Comm. 2025",
      venueNote: "",
      title: "Predicting human mobility flows in cities using deep learning on satellite imagery",
      authors: "Yichen Xu, Song Gao, Qunying Huang, Aslıgül Göçmen, Qiang Zhu, Feng Zhang.",
      url: "https://www.nature.com/articles/s41467-025-65373-z",
      topicId: "ai4science",
      selected: true,
      figure: "assets/images/papers/pub-2025-nature-comm.png"
    },
    {
      id: "pub-2025-ml-skeleton",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "Machine Learning",
      venueShort: "Machine Learning 2025",
      venueNote: "",
      title: "Progressive semantic learning for unsupervised skeleton-based action recognition",
      authors: "Hao Qin, Luyuan Chen, Ming Kong, Zhuoran Zhao, Xianzhou Zeng, Mengxu Lu, Qiang Zhu.",
      url: "https://doi.org/10.1007/s10994-024-06667-z",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2025-ml-contrastive",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "Machine Learning",
      venueShort: "Machine Learning 2025",
      venueNote: "",
      title: "Semantic-aware contrastive learning via multi-prompt alignment",
      authors: "Zhuoran Zhao, Hao Qin, Ming Kong, Luyuan Chen, Di Xie, Jiang Zhu, Qiang Zhu.",
      url: "https://doi.org/10.1007/s10994-024-06665-1",
      topicId: "dcai",
      selected: false
    },
    {
      id: "pub-2025-st-service",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "《时空信息学报》",
      venueShort: "时空信息学报 2025",
      venueNote: "",
      title: "大模型技术赋能时空计算服务的思路与实践",
      authors: "沈妙，陈露元，李然，张丰，朱强。",
      url: "https://doi.org/10.20117/j.jsti.202506003",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2025-mole",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "AAAI",
      venueShort: "AAAI 2025",
      venueNote: "",
      title: "MoLE: Decoding by Mixture of Layer Experts Alleviates Hallucination in Large Vision-Language Models",
      authors: "Tian Liang, Yuetian Du, Jing Huang, Ming Kong, Luyuan Chen, Yadong Li, Siye Chen, Qiang Zhu.",
      url: "https://doi.org/10.1609/aaai.v39i18.34056",
      topicId: "dcai",
      selected: false
    },
    {
      id: "pub-2025-mhbench",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "AAAI",
      venueShort: "AAAI 2025",
      venueNote: "",
      title: "MHBench: Demystifying Motion Hallucination in VideoLLMs",
      authors: "Ming Kong, Xianzhou Zeng, Luyuan Chen, Yadong Li, Bo Yan, Qiang Zhu.",
      url: "https://doi.org/10.1609/aaai.v39i4.32463",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2025-miccai-conf",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "MICCAI",
      venueShort: "MICCAI 2025",
      venueNote: "",
      title: "Confidence Calibration for Multimodal LLMs: An Empirical Study through Medical VQA",
      authors: "Yuetian Du, Yucheng Wang, Ming Kong, Tian Liang, Qiang Long, Bingdi Chen, Qiang Zhu.",
      url: "https://doi.org/10.1007/978-3-032-04978-0_9",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2025-miccai-adhd",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "MICCAI",
      venueShort: "MICCAI 2025",
      venueNote: "",
      title: "Explainable ADHD Diagnostic Framework Using Weakly-Supervised Action Recognition",
      authors: "Ninghan Fan, Ming Kong, Jing Huang, Bingdi Chen, Qiang Zhu.",
      url: "https://doi.org/10.1007/978-3-032-04984-1_18",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2025-midl",
      year: 2025,
      yearGroup: "2025",
      era: "recent",
      venue: "MIDL",
      venueShort: "MIDL 2025",
      venueNote: "论文集于 2026 年出版",
      title: "Style-Aligned Image Composition for Robust Detection of Abnormal Cells in Cytopathology",
      authors: "Qiuyi Qi, Xin Li, Ming Kong, Zikang Xu, Bingdi Chen, Qiang Zhu, S. Kevin Zhou.",
      url: "https://proceedings.mlr.press/v301/qi26a.html",
      topicId: "ai4science",
      selected: false
    },

    // --- 2024 (7) ---
    {
      id: "pub-2024-cvpr-qap",
      year: 2024,
      yearGroup: "2024",
      era: "recent",
      venue: "CVPR",
      venueShort: "CVPR 2024",
      venueNote: "",
      title: "Querying as Prompt: Parameter-Efficient Learning for Multimodal Language Model",
      authors: "Tian Liang, Jing Huang, Ming Kong, Luyuan Chen, Qiang Zhu.",
      url: "https://openaccess.thecvf.com/content/CVPR2024/html/Liang_Querying_as_Prompt_Parameter-Efficient_Learning_for_Multimodal_Language_Model_CVPR_2024_paper.html",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2024-icme-pose",
      year: 2024,
      yearGroup: "2024",
      era: "recent",
      venue: "ICME",
      venueShort: "ICME 2024",
      venueNote: "",
      title: "Probablistic Restoration with Adaptive Noise Sampling for 3D Human Pose Estimation",
      authors: "Xianzhou Zeng, Hao Qin, Ming Kong, Luyuan Chen, Qiang Zhu.",
      url: "https://doi.org/10.1109/icme57554.2024.10687670",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2024-acmmm-mafid",
      year: 2024,
      yearGroup: "2024",
      era: "recent",
      venue: "ACM Multimedia",
      venueShort: "ACM MM 2024",
      venueNote: "Demo",
      title: "MAF-ID: Multi-Agent Framework for Interactive Dubbing through Deep Video Understanding",
      authors: "Zhanbin Hu, Xiaodong He, Renzhou Pan, Xianzhou Zeng, Chenming Fan, Qiang Zhu.",
      url: "https://doi.org/10.1145/3664647.3684992",
      topicId: "agentic",
      selected: false
    },
    {
      id: "pub-2024-prcv-msdetr",
      year: 2024,
      yearGroup: "2024",
      era: "recent",
      venue: "PRCV",
      venueShort: "PRCV 2024",
      venueNote: "",
      title: "MS-DETR: Exploiting Modality Synergy for Moment Retrieval and Highlight Detection",
      authors: "Luyuan Chen, Jing Huang, Ming Kong, Tian Liang, Qiang Zhu, Jianwu Wu.",
      url: "https://doi.org/10.1007/978-981-97-8792-0_29",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2024-media",
      year: 2024,
      yearGroup: "2024",
      era: "recent",
      venue: "Medical Image Analysis",
      venueShort: "Med. Image Anal. 2024",
      venueNote: "",
      title: "Simulating doctors’ thinking logic for chest X-ray report generation via Transformer-based Semantic Query learning",
      authors: "Danyang Gao, Ming Kong, Yongrui Zhao, Jing Huang, Zhengxing Huang, Kun Kuang, Fei Wu, Qiang Zhu.",
      url: "https://doi.org/10.1016/j.media.2023.102982",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2024-cehui",
      year: 2024,
      yearGroup: "2024",
      era: "recent",
      venue: "《测绘学报》",
      venueShort: "测绘学报 2024",
      venueNote: "53 卷 6 期，985–998 页",
      title: "智能化测绘的混合计算范式与方法研究",
      authors: "陈军，艾廷华，闫利，刘万增，李志林，朱强，高井祥，谢洪，武昊，张俊。",
      url: "https://www.csgpc.org/detail/23293.html",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2024-eer",
      year: 2024,
      yearGroup: "2024",
      era: "recent",
      venue: "《电化教育研究》",
      venueShort: "电化教育研究 2024",
      venueNote: "",
      title: "基于 GAI 的逆向工程教学思维在人机协作中的应用研究——以编程教育为例",
      authors: "翟雪松，张丽洁，夏亮亮，徐鑫，朱强。",
      url: "https://doi.org/10.13811/j.cnki.eer.2024.09.008",
      topicId: "other",
      selected: false
    },

    // --- 2023 (4) ---
    {
      id: "pub-2023-acml",
      year: 2023,
      yearGroup: "2023",
      era: "recent",
      venue: "ACML",
      venueShort: "ACML 2023",
      venueNote: "论文集于 2024 年出版",
      title: "Temporal RPN Learning for Weakly-Supervised Temporal Action Localization",
      authors: "Jing Huang, Ming Kong, Luyuan Chen, Tian Liang, Qiang Zhu.",
      url: "https://proceedings.mlr.press/v222/huang24a.html",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2023-icmr",
      year: 2023,
      yearGroup: "2023",
      era: "recent",
      venue: "ICMR",
      venueShort: "ICMR 2023",
      venueNote: "",
      title: "CLAP: Contrastive Language-Audio Pre-training Model for Multi-modal Sentiment Analysis",
      authors: "Tianqi Zhao, Ming Kong, Tian Liang, Qiang Zhu, Kun Kuang, Fei Wu.",
      url: "https://doi.org/10.1145/3591106.3592296",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2023-acmmm-cftf",
      year: 2023,
      yearGroup: "2023",
      era: "recent",
      venue: "ACM Multimedia",
      venueShort: "ACM MM 2023",
      venueNote: "Demo",
      title: "CFTF: Controllable Fine-grained Text2Face and Its Human-in-the-loop Suspect Portraits Application",
      authors: "Zhanbin Hu, Jianwu Wu, Danyang Gao, Yixu Zhou, Qiang Zhu.",
      url: "https://doi.org/10.1145/3581783.3612673",
      topicId: "world",
      selected: false
    },
    {
      id: "pub-2023-tkde",
      year: 2023,
      yearGroup: "2023",
      era: "recent",
      venue: "IEEE Transactions on Knowledge and Data Engineering",
      venueShort: "IEEE TKDE 2023",
      venueNote: "2022 年在线发表",
      title: "Learning Decomposed Representations for Treatment Effect Estimation",
      authors: "Anpeng Wu, Junkun Yuan, Kun Kuang, Bo Li, Runze Wu, Qiang Zhu, Yueting Zhuang, Fei Wu.",
      url: "https://doi.org/10.1109/TKDE.2022.3150807",
      topicId: "ai4science",
      selected: false
    },

    // --- 2022 (2) ---
    {
      id: "pub-2022-miccai",
      year: 2022,
      yearGroup: "2022",
      era: "recent",
      venue: "MICCAI",
      venueShort: "MICCAI 2022",
      venueNote: "",
      title: "TranSQ: Transformer-based Semantic Query for Medical Report Generation",
      authors: "Ming Kong, Zhengxing Huang, Kun Kuang, Qiang Zhu, Fei Wu.",
      url: "https://doi.org/10.1007/978-3-031-16452-1_58",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2022-aim",
      year: 2022,
      yearGroup: "2022",
      era: "recent",
      venue: "Artificial Intelligence in Medicine",
      venueShort: "AI in Medicine 2022",
      venueNote: "",
      title: "Attribute-aware interpretation learning for thyroid ultrasound diagnosis",
      authors: "Ming Kong, Qing Guo, Shuowen Zhou, Mengze Li, Kun Kuang, Zhengxing Huang, Fei Wu, Xiaohong Chen, Qiang Zhu.",
      url: "https://doi.org/10.1016/j.artmed.2022.102344",
      topicId: "ai4science",
      selected: false
    },

    // --- 2021 (2) ---
    {
      id: "pub-2021-fitee",
      year: 2021,
      yearGroup: "2021",
      era: "recent",
      venue: "Frontiers of Information Technology & Electronic Engineering",
      venueShort: "FITEE 2021",
      venueNote: "",
      title: "Auxiliary diagnostic system for ADHD in children based on AI technology",
      authors: "Yanyi Zhang, Ming Kong, Tianqi Zhao, Wenchen Hong, Di Xie, Chunmao Wang, Rongwang Yang, Rong Li, Qiang Zhu.",
      url: "https://doi.org/10.1631/fitee.1900729",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2021-eng",
      year: 2021,
      yearGroup: "2021",
      era: "recent",
      venue: "Engineering",
      venueShort: "Engineering 2021",
      venueNote: "",
      title: "Deep Sequential Feature Learning in Clinical Image Classification of Infectious Keratitis",
      authors: "Yesheng Xu, Ming Kong, Wenjia Xie, Runping Duan, Zhengqing Fang, Yuxiao Lin, Qiang Zhu, Siliang Tang, Fei Wu, Yu-Feng Yao.",
      url: "https://doi.org/10.1016/j.eng.2020.04.012",
      topicId: "ai4science",
      selected: false
    },

    // --- 2020 (2) ---
    {
      id: "pub-2020-acmmm",
      year: 2020,
      yearGroup: "2020",
      era: "recent",
      venue: "ACM Multimedia",
      venueShort: "ACM MM 2020",
      venueNote: "Demo",
      title: "ADHD Intelligent Auxiliary Diagnosis System Based on Multimodal Information Fusion",
      authors: "Yanyi Zhang, Ming Kong, Tianqi Zhao, Wenchen Hong, Qiang Zhu, Fei Wu.",
      url: "https://doi.org/10.1145/3394171.3414359",
      topicId: "ai4science",
      selected: false
    },
    {
      id: "pub-2020-bibm",
      year: 2020,
      yearGroup: "2020",
      era: "recent",
      venue: "BIBM",
      venueShort: "IEEE BIBM 2020",
      venueNote: "",
      title: "IB-M: A Flexible Framework to Align an Interpretable Model and a Black-box Model",
      authors: "Mengze Li, Kun Kuang, Qiang Zhu, Xiaohong Chen, Qing Guo, Fei Wu.",
      url: "https://doi.org/10.1109/bibm49941.2020.9313119",
      topicId: "dcai",
      selected: false
    },

    // --- 朱强老师早期论文 (2004–2009, 共 10 篇) ---
    {
      id: "pub-2009-lsmmrm",
      year: 2009,
      yearGroup: "2009",
      era: "early",
      venue: "ACM LS-MMRM Workshop",
      venueShort: "ACM LS-MMRM 2009",
      venueNote: "",
      title: "Near-duplicate detection for images and videos",
      authors: "Xin Yang, Qiang Zhu, Kwang-Ting Cheng.",
      url: "https://doi.org/10.1145/1631058.1631073",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2009-acmmm",
      year: 2009,
      yearGroup: "2009",
      era: "early",
      venue: "ACM Multimedia",
      venueShort: "ACM MM 2009",
      venueNote: "",
      title: "MyFinder: near-duplicate detection for large image collections",
      authors: "Xin Yang, Qiang Zhu, Kwang-Ting Cheng.",
      url: "https://doi.org/10.1145/1631272.1631495",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2006-acmmm",
      year: 2006,
      yearGroup: "2006",
      era: "early",
      venue: "ACM Multimedia",
      venueShort: "ACM MM 2006",
      venueNote: "",
      title: "Multimodal fusion using learned text concepts for image categorization",
      authors: "Qiang Zhu, Mei-Chen Yeh, Kwang-Ting Cheng.",
      url: "https://doi.org/10.1145/1180639.1180698",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2006-cvpr",
      year: 2006,
      yearGroup: "2006",
      era: "early",
      venue: "CVPR",
      venueShort: "CVPR 2006",
      venueNote: "",
      title: "Fast Human Detection Using a Cascade of Histograms of Oriented Gradients",
      authors: "Qiang Zhu, Mei-Chen Yeh, Kwang-Ting Cheng, S. Avidan.",
      url: "https://doi.org/10.1109/cvpr.2006.119",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2005-iccv",
      year: 2005,
      yearGroup: "2005",
      era: "early",
      venue: "ICCV",
      venueShort: "ICCV 2005",
      venueNote: "",
      title: "Learning a sparse, corner-based representation for time-varying background modelling",
      authors: "Qiang Zhu, S. Avidan, Kwang-Ting Cheng.",
      url: "https://doi.org/10.1109/iccv.2005.134",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2005-icip",
      year: 2005,
      yearGroup: "2005",
      era: "early",
      venue: "ICIP",
      venueShort: "IEEE ICIP 2005",
      venueNote: "",
      title: "Using visual features for anti-spam filtering",
      authors: "Ching-Tung Wu, Kwang-Ting Cheng, Qiang Zhu, Yi-Leh Wu.",
      url: "https://doi.org/10.1109/icip.2005.1530440",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2004-fg",
      year: 2004,
      yearGroup: "2004",
      era: "early",
      venue: "FG",
      venueShort: "IEEE FG 2004",
      venueNote: "",
      title: "Adaptive learning of an accurate skin-color model",
      authors: "Qiang Zhu, Kwang-Ting Cheng, Ching-Tung Wu, Yi-Leh Wu.",
      url: "https://doi.org/10.1109/afgr.2004.1301506",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2004-acmmm",
      year: 2004,
      yearGroup: "2004",
      era: "early",
      venue: "ACM Multimedia",
      venueShort: "ACM MM 2004",
      venueNote: "",
      title: "An adaptive skin model and its application to objectionable image filtering",
      authors: "Qiang Zhu, Ching-Tung Wu, Kwang-Ting Cheng, Yi-Leh Wu.",
      url: "https://doi.org/10.1145/1027527.1027538",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2004-icme",
      year: 2004,
      yearGroup: "2004",
      era: "early",
      venue: "ICME",
      venueShort: "IEEE ICME 2004",
      venueNote: "",
      title: "SSD tracking using dynamic template and log-polar transformation",
      authors: "Qiang Zhu, Kwang-Ting Cheng, Hongjiang Zhang.",
      url: "https://doi.org/10.1109/icme.2004.1394294",
      topicId: "other",
      selected: false
    },
    {
      id: "pub-2004-icip",
      year: 2004,
      yearGroup: "2004",
      era: "early",
      venue: "ICIP",
      venueShort: "IEEE ICIP 2004",
      venueNote: "",
      title: "A unified adaptive approach to accurate skin detection",
      authors: "Qiang Zhu, Kwang-Ting Cheng, Ching-Tung Wu.",
      url: "https://doi.org/10.1109/icip.2004.1419517",
      topicId: "other",
      selected: false
    }
  ],

  // 6. 开源代码与评测基准
  resourcesNote: "以下汇总课题组公开发布的代码库与评测基准，托管于 GitHub 及 Hugging Face。",
  resources: [
    {
      name: "WhatIfBench & PRISM",
      kind: "评测代码与数据集",
      venue: "Findings of EMNLP 2026",
      description:
        "包含 220 道开放式反事实推理问题与 PRISM 因果图评测脚本，用于检查模型回答中的因果衔接与解释是否充分。",
      links: [
        { label: "GitHub 代码", url: "https://github.com/zju-gt/WhatIfBench", icon: "assets/logos/github.svg" },
        { label: "Hugging Face 数据集", url: "https://huggingface.co/datasets/zju-gt/WhatIfBench", icon: "assets/logos/huggingface.svg" }
      ]
    },
    {
      name: "CA-TTS",
      kind: "开源代码",
      venue: "CVPR 2026",
      description:
        "对应 CVPR 2026 论文《Linking Perception, Confidence and Accuracy in MLLMs》，与阿里巴巴研究人员合著并公开实现。",
      links: [{ label: "GitHub 代码", url: "https://github.com/alibaba/CA-TTS", icon: "assets/logos/github.svg" }]
    },
    {
      name: "CARE",
      kind: "开源代码",
      venue: "MICCAI 2026",
      description:
        "对应 MICCAI 2026 医学视觉问答置信度校准研究《CARE: Confidence-Aware Reasoning for Reliable Medical VQA》。",
      links: [{ label: "GitHub 代码", url: "https://github.com/anotherbricki/CARE", icon: "assets/logos/github.svg" }]
    },
    {
      name: "UrbanGeoEval",
      kind: "评测基准与代码",
      venue: "ACL 2026",
      description:
        "覆盖六大洲 18 座城市的地理事实记忆与空间推理评测基准与公开代码。",
      links: [{ label: "GitHub 代码与数据", url: "https://github.com/mtskyyy/UrbanGeoEval", icon: "assets/logos/github.svg" }]
    }
  ],

  // 7. 联系与招生招聘
  join: {
    intro:
      "浙江大学 MetaMind 课题组由人工智能学院朱强教授牵头，常年招收博士研究生、硕士研究生、博士后研究员、科研助理及本科科研实习生，欢迎对智能体、递归自我改进、数据与评测、世界模型与空间智能及 AI+X 有志趣的同学与学者来信联系。",
    admissions: [
      {
        badge: "Ph.D. Admissions",
        title: "博士研究生招生",
        tracks: "直接攻博 · 硕博连读 · 普通招考（申请-考核制）",
        description:
          "欢迎计算机、人工智能、软件工程、数学、遥感/地学、生物医药等相关背景，具备扎实代码能力与科研自驱力的同学申请。建议提前邮件联系意向导师并附简历与代表作。",
        links: [
          { label: "浙江大学研究生招生网（博士报名）", url: "http://yz.zju.edu.cn", primary: true },
          { label: "邮件联系朱强教授", url: "mailto:zhuq@zju.edu.cn" }
        ]
      },
      {
        badge: "Master Admissions",
        title: "硕士研究生招生",
        tracks: "暑期夏令营 · 推免预报名 · 全国硕士统考",
        description:
          "欢迎对智能体、强化学习、多模态大模型、世界模型及 AI4Science 方向有浓厚兴趣的同学报考浙江大学人工智能学院及地球科学学院相关专业。",
        links: [
          { label: "浙江大学研究生招生网（硕士报名）", url: "http://yz.zju.edu.cn", primary: true },
          { label: "查看研究方向", url: "#research" }
        ]
      },
      {
        badge: "Postdoc · 常年招聘",
        title: "博士后研究员招聘",
        tracks: "智能体与 RSI · 数据与评测 · 世界模型与空间智能 · AI+X",
        description:
          "依托浙江大学人工智能学院及跨学科合作平台，提供具有竞争力的薪酬待遇、充足算力支持及与蚂蚁、阿里、华为等一线团队的深度产学研交流机会。",
        links: [
          { label: "浙江大学博士后招聘与管理网", url: "https://hr.zju.edu.cn/bsh/", primary: true },
          { label: "浙江大学人才工作办专栏", url: "https://talent.zju.edu.cn/" }
        ]
      },
      {
        badge: "RA & Interns",
        title: "科研助理与本科科研实习",
        tracks: "科研助理（在招 1 人）· 本科生科研训练与暑期实习",
        description:
          "2026 年 10 月 26 日发布浙江大学人工智能学院朱强教授课题组科研助理招聘公告（1 人）；同时长期欢迎优秀本科生进组开展科研实习与毕业设计。",
        links: [
          {
            label: "查看科研助理官方招聘公告",
            url: "https://ehr.zju.edu.cn/vuejs/recruitment/position-detail.htm?id=N1880101077086373063",
            primary: true
          },
          { label: "实习邮件投递", url: "mailto:zhuq@zju.edu.cn" }
        ]
      }
    ],
    applyTip:
      "邮件申请建议标题格式：[申请类别-姓名-学校与专业-预计入学/到岗年份]（例如：[2028直博申请-张三-浙江大学计算机]），并附个人简历（PDF）、成绩单及代表性论文或 GitHub 链接。",
    recruitNotice: {
      date: "2026 年 10 月 26 日",
      title: "浙江大学人工智能学院朱强教授课题组科研助理招聘公告",
      description: "招聘科研助理 1 人，具体岗位要求与申请截止时间请参阅浙江大学人才招聘系统官方公告。",
      url: "https://ehr.zju.edu.cn/vuejs/recruitment/position-detail.htm?id=N1880101077086373063"
    },
    contacts: [
      { label: "办公地点", value: "浙江大学玉泉校区曹光彪主楼 545 室" },
      { label: "朱强教授（PI）", value: "zhuq@zju.edu.cn", href: "mailto:zhuq@zju.edu.cn" },
      { label: "孔鸣研究员（Co-PI）", value: "zjukongming@zju.edu.cn", href: "mailto:zjukongming@zju.edu.cn" },
      { label: "刘洁研究员（Co-PI）", value: "liujie.jay98@gmail.com", href: "mailto:liujie.jay98@gmail.com" },
      { label: "行政联系（董梦莎）", value: "dongms@zju.edu.cn", href: "mailto:dongms@zju.edu.cn" },
      { label: "朱强教授主页", value: "https://person.zju.edu.cn/zhuq", href: "https://person.zju.edu.cn/zhuq" },
      { label: "GitHub 组织", value: "https://github.com/zju-metamind", href: "https://github.com/zju-metamind" }
    ]
  }
};
