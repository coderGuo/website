import soundprint from './assets/prepared/acoustic-soundprint.webp'
import emission from './assets/prepared/acoustic-emission.webp'
import drone from './assets/prepared/drone-survey.webp'
import robot from './assets/prepared/in-blade.webp'
import backscatter from './assets/prepared/backscatter-scan.webp'
import deicing from './assets/prepared/infrared-deicing.webp'
import coastal from './assets/prepared/coastal.webp'
import ridge from './assets/prepared/ridge.webp'
import { site } from './site.js'

export const navigation = [
  ['about', '关于我们', 'About'],
  ['solutions', '核心业务', 'Services'],
  ['technology', '核心技术', 'Technology'],
  ['applications', site.projects.length ? '项目案例' : '应用场景', site.projects.length ? 'Projects' : 'Applications'],
  ['approach', '服务流程', 'Process']
]

export const businessLines = [
  {
    id: 'monitoring',
    label: ['监测', 'Monitoring'],
    kicker: '01 · Monitoring',
    summary: ['在叶片根部与壳体布置声学传感器，持续跟踪运行声纹并捕捉瞬态声发射事件，在表面形貌变化出现之前感知内部损伤迹象。', 'Acoustic sensors on the blade root and shell track operating soundprints and capture transient acoustic emissions, sensing internal damage signs before they appear on the surface.']
  },
  {
    id: 'inspection',
    label: ['检测', 'Inspection'],
    kicker: '02 · Inspection',
    summary: ['外部由无人机贴近采集表面与接闪器影像，内部由内检小车深入叶腔检查主梁与粘接缝，再以防雷专项核查和背散扫描补齐结构内部的判断依据。', 'Drones survey exterior surfaces and lightning receptors while crawler robots inspect spars and bond lines inside the cavity, complemented by lightning continuity checks and backscatter scanning.']
  },
  {
    id: 'deicing',
    label: ['除冰', 'De-icing'],
    kicker: '03 · De-icing',
    summary: ['面向低温覆冰工况，以非接触红外辐射加热叶片覆冰区域，使冰层界面融化并自然脱落，减少人工登高除冰风险与冬季停机损失。', 'Non-contact infrared radiation heats icy areas of the blade so ice melts at the interface and sheds naturally, reducing rope-access risks and winter downtime.']
  }
]

export const services = [
  {
    id: 'soundprint', line: 'monitoring', image: soundprint,
    title: ['声纹监控', 'Soundprint monitoring'],
    text: ['在叶根及关键部位采集叶片运行声音并提取声纹特征，为每台风机建立声纹基线；当叶片开裂、前缘剥蚀或表面附着异物引起的声音特征持续偏移时及时提示复查。', 'Operating sound captured near the blade root builds an acoustic baseline per turbine. Persistent feature shifts associated with cracking, erosion or surface deposits are flagged for review.'],
    result: ['声纹基线档案与异常趋势报告', 'Acoustic baseline profile and trend reports'],
    alt: ['安装在叶片根部壳体旁的声纹采集探头与监测终端', 'Acoustic soundprint probe and monitoring unit installed near the blade root']
  },
  {
    id: 'emission', line: 'monitoring', image: emission,
    title: ['声发射监控', 'Acoustic emission monitoring'],
    text: ['布置在壳体上的声发射传感器阵列捕捉材料内部裂纹萌生与扩展瞬间释放的弹性波，依据多传感器到达时差定位损伤源，从机械与风噪背景中筛出有效事件并分级预警。', 'An array of shell-mounted sensors captures elastic waves released by crack initiation and growth, locating damage sources from arrival times while filtering out operational noise.'],
    result: ['损伤源定位结果与分级预警记录', 'Damage source locations and graded alert log'],
    alt: ['布置在叶片复合材料壳体上的声发射传感器阵列', 'Acoustic emission sensor pucks bonded to the composite blade shell']
  },
  {
    id: 'exterior', line: 'inspection', image: drone,
    title: ['无人机外部检测', 'Drone exterior inspection'],
    text: ['无人机沿规划航线贴近叶片各面采集高清影像，覆盖前缘侵蚀、表面裂纹、涂层脱落与接闪器外观状态，按机组、叶片和展向位置归档，形成可追溯的缺陷分布图。', 'Drones fly planned paths along each blade face to photograph leading-edge erosion, cracks, coating loss and lightning receptors, indexed by turbine, blade and span into a defect map.'],
    result: ['叶片缺陷分布图与高清影像档案', 'Blade defect map and photo archive'],
    alt: ['无人机贴近风机叶片外表面进行外部检测', 'A drone inspecting the exterior surface of an offshore blade']
  },
  {
    id: 'interior', line: 'inspection', image: robot,
    title: ['内检小车检测', 'Robotic interior inspection'],
    text: ['内检小车从叶根人孔进入叶腔，沿主梁、腹板和壳体粘接缝行进，在照明与高清摄像下记录内腔结构细节，替代人员钻腔作业，把疑点与相邻结构特征一并留存。', 'A crawler robot enters through the root opening and travels along spars, shear webs and bond lines, recording lit high-definition footage without sending people inside the cavity.'],
    result: ['内腔巡检影像与结构异常位置清单', 'Cavity footage and structural anomaly list'],
    alt: ['橙色四轮内检小车在叶片内腔行进检测', 'Four-wheel inspection rover driving inside the blade cavity']
  },
  {
    id: 'backscatter', line: 'inspection', image: backscatter,
    title: ['背散扫描', 'Backscatter scanning'],
    text: ['针对目视与常规影像难以判断的区域开展便携背散扫描，采集叶片复合材料内部的背散信号并成像，辅助判断分层、脱粘、夹杂等内部缺陷的位置与范围，为维修决策提供依据。', 'Portable backscatter scanning images internal material responses where surface views are inconclusive, helping locate and size delamination, disbonds and inclusions to guide repair decisions.'],
    result: ['扫描成像图谱与缺陷范围标注', 'Scan images with annotated defect extents'],
    alt: ['技术人员使用便携扫描设备对叶片表面进行背散扫描', 'Technician scanning a blade surface with a portable backscatter scanner']
  },
  {
    id: 'deicing', line: 'deicing', image: deicing,
    title: ['自动化红外除冰', 'Automated infrared de-icing'],
    text: ['利用红外辐射非接触加热叶片覆冰区域，使冰层与表面结合处快速升温融化，冰层在气流或自重作用下剥离脱落，无需人员攀爬叶片或喷洒化学药剂，适用于结冰期集中作业。', 'Infrared radiant panels heat icy areas without contact so ice melts at the bond interface and sheds under airflow or gravity, with no climbing crews or chemical sprays.'],
    result: ['除冰作业记录与覆冰消除核验影像', 'De-icing operation log and verification images'],
    alt: ['红外加热阵列照射覆冰叶片使冰层融化脱落', 'Infrared heating array thawing ice on a wind turbine blade']
  }
]

export const technology = [
  {
    title: ['声纹与声发射协同感知', 'Soundprint & emission sensing'],
    text: ['叶根壳体内壁布置声学与声发射传感点位，兼顾连续声纹基线跟踪和瞬态弹性波事件捕捉，在机组正常运行状态下完成数据采集与异常初筛。', 'Soundprint and acoustic-emission points on the inner shell near the root track continuous baselines and transient events while the turbine keeps running.'],
    part: ['叶根声学传感区', 'Root acoustic zone']
  },
  {
    title: ['内外协同无人化巡检路径', 'Coordinated robotic paths'],
    text: ['外检无人机沿叶面规划航线采集表面细节，内检小车沿腹板与主梁行进记录内腔影像，两侧数据统一对应到机组、叶片与展向位置，方便对照复查。', 'Exterior drones and interior crawler robots follow planned routes; both datasets map to turbine, blade and span position for side-by-side review.'],
    part: ['内腔小车巡检路径', 'In-cavity rover path']
  },
  {
    title: ['前缘扫描成像与红外加热', 'Leading-edge scan & infrared heat'],
    text: ['在外表面疑点区域开展背散扫描复核内部结构，在覆冰区域用红外阵列非接触加热融冰，同一片前缘作业带贯通精细检测与主动除冰两类场景。', 'Backscatter scans reveal internal structure at suspect spots while infrared arrays thaw icing zones along the same leading-edge band, uniting inspection and de-icing.'],
    part: ['外表面扫描与加热区', 'Surface scan & heating zone']
  }
]

const scenarios = [
  {
    id: 'offshore', image: coastal, focus: '68% center', service: 2,
    title: ['海上风场', 'Offshore wind farms'],
    kicker: 'OFFSHORE',
    alt: ['蓝绿色海面上风机叶片与运维船', 'Offshore turbine and a service vessel'],
    text: ['海上作业窗口有限。先用无人机快速筛查叶片外观，对可疑部位再以背散扫描复核内部结构，把登机核查集中在真正需要处理的位置。', 'When offshore windows are short, a drone survey screens blade surfaces and backscatter scanning checks suspect spots before committing crews to a visit.'],
    actions: [
      ['梳理历史记录与监测提示，确认优先复查的机组。', 'Combine inspection history and monitoring alerts to prioritize turbines.'],
      ['结合出海窗口安排无人机航线与背散复检点位。', 'Coordinate drone routes and backscatter scan points with access windows.'],
      ['把需登机核查的异常点汇总到同一份作业清单。', 'List the findings that need a hands-on follow-up.']
    ]
  },
  {
    id: 'onshore', image: ridge, focus: '72% center', service: 5,
    title: ['山地风场', 'Mountain wind farms'],
    kicker: 'ONSHORE',
    alt: ['沿山脊排列的白色风机与山间薄雾', 'Wind turbines on a misty mountain ridge'],
    text: ['山地机组沿山脊分布、转场耗时，冬季冻雨覆冰突出。日常用无人机与内检小车排查结构损伤，结冰期集中安排自动化红外除冰，按线路组织作业减少往返。', 'Mountain turbines face long travel times and winter icing. Routine drone and rover checks cover structural health, while infrared de-icing runs by route during icing periods.'],
    actions: [
      ['按山路通行条件和机组分布安排巡检顺序。', 'Plan the survey around road access and turbine locations.'],
      ['结合气象结冰预警提前部署红外除冰设备与点位。', 'Stage infrared de-icing units ahead of forecast icing periods.'],
      ['汇总每台风机的检测与除冰记录，核对作业后叶片状态。', 'Review inspection and de-icing logs and check post-work blade condition.']
    ]
  }
]
export const applications = site.projects.length ? site.projects : scenarios
export const processSteps = [
  {
    title: ['监测预警', 'Monitor'],
    text: ['部署声纹与声发射监测点位，持续采集运行声学数据，识别早期异常并推送预警线索。', 'Deploy soundprint and acoustic-emission points to track operating acoustics and flag early anomalies.']
  },
  {
    title: ['检测定位', 'Inspect'],
    text: ['无人机、内检小车与背散扫描协同作业，确认缺陷类型、位置与范围。', 'Combine drones, interior rovers and backscatter scanning to confirm defect type, location and extent.']
  },
  {
    title: ['除冰处置与复核', 'De-ice & verify'],
    text: ['结冰工况下实施自动化红外除冰；对确认缺陷制定维修复核计划，完工后回到原位复查并更新叶片档案。', 'Apply automated infrared de-icing in icing conditions; carry out planned repairs and revisit the same locations to update the blade record.']
  }
]
export const metrics = site.metrics.length ? site.metrics : [
  { value: services.length, unit: ['项', ''], label: ['专项技术能力', 'Specialized capabilities'] },
  { value: scenarios.length, unit: ['类', ''], label: ['典型风场环境', 'Wind farm settings'] },
  { value: processSteps.length, unit: ['步', ''], label: ['监测到处置闭环', 'Steps in the closed loop'] }
]
