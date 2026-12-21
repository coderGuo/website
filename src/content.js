import drone from './assets/prepared/drone-survey.webp'
import robot from './assets/prepared/in-blade.webp'
import lightning from './assets/prepared/receptor.webp'
import repair from './assets/prepared/rope-access.webp'
import coastal from './assets/prepared/coastal.webp'
import ridge from './assets/prepared/ridge.webp'
import { site } from './site.js'

export const navigation = [
  ['about', '关于我们', 'About'],
  ['solutions', '解决方案', 'Services'],
  ['technology', '核心技术', 'Technology'],
  ['applications', site.projects.length ? '项目案例' : '应用场景', site.projects.length ? 'Projects' : 'Applications'],
  ['approach', '服务流程', 'Process']
]

export const services = [
  {
    id: 'exterior', image: drone,
    title: ['叶片外部巡检', 'Exterior inspection'],
    text: ['无人机沿叶片各面采集高清影像，定位前缘侵蚀、表面裂纹与涂层脱落，标记需要近距离复查的位置。', 'A drone photographs each side of the blade. We map leading-edge erosion, cracks and coating loss for closer inspection.'],
    result: ['缺陷位置图与巡检影像', 'Defect map and inspection photos'],
    alt: ['无人机靠近风机叶片外表面巡检', 'A drone inspecting the surface of an offshore blade']
  },
  {
    id: 'interior', image: robot,
    title: ['叶片内部检测', 'Interior inspection'],
    text: ['巡检机器人进入叶片内腔，沿腹板和粘接缝记录结构细节，帮助运维团队判断哪些部位需要进一步检测。', 'An inspection rover records shear webs and bond lines inside the blade, highlighting areas that need further examination.'],
    result: ['内腔影像与异常位置记录', 'Internal footage and location log'],
    alt: ['带照明和摄像设备的内腔巡检机器人', 'A camera-equipped rover inside the blade']
  },
  {
    id: 'lightning', image: lightning,
    title: ['防雷系统检测', 'Lightning protection'],
    text: ['检查叶片接闪器外观，结合导电通路的检测记录，逐项核对异常点，便于安排检修与复测。', 'We check the condition of lightning receptors and compare continuity readings to flag connections for service or retesting.'],
    result: ['接闪器状态与检测记录', 'Receptor condition and test record'],
    alt: ['技术人员检查叶片接闪器', 'A technician checking a lightning receptor']
  },
  {
    id: 'repair', image: repair,
    title: ['叶片维修与维护', 'Blade repair'],
    text: ['根据缺陷范围和现场条件制定修复计划。完工后在原位置复查，保留修复前后的影像，方便后续跟踪。', 'We plan repairs around the damage and site conditions, then revisit the same location to document the result for future inspections.'],
    result: ['维修记录与前后对照影像', 'Repair log and comparison photos'],
    alt: ['绳索作业人员修复海上风机叶片表面', 'A rope access specialist repairing a blade offshore']
  }
]

export const technology = [
  {
    title: ['表面影像定位', 'Surface mapping'],
    text: ['把每张巡检照片对应到机组、叶片、所在面和距叶根的位置。下一次巡检，团队可以回到同一处观察变化。', 'Photos are indexed by turbine, blade, surface and distance from the root so crews can revisit the same spot over time.'],
    part: ['叶片前缘', 'Leading edge']
  },
  {
    title: ['内腔结构观察', 'Inside the shell'],
    text: ['沿主梁、腹板与壳体的连接区域记录连续影像。把疑点和邻近的结构特征一起保留，便于工程人员复核。', 'Continuous footage captures the interfaces between spars, webs and shell. The surrounding structure provides context for engineering review.'],
    part: ['腹板与粘接区', 'Web and bond line']
  },
  {
    title: ['防雷通路核查', 'Lightning path checks'],
    text: ['把接闪器表面的痕迹和对应的导通检测结果放在一起看，区分需要跟踪的外观变化和需要复测的连接点。', 'We pair receptor photographs with continuity results to distinguish surface marks from connections that require retesting.'],
    part: ['叶尖接闪器', 'Tip receptor']
  }
]

const scenarios = [
  {
    id: 'offshore', image: coastal, focus: '68% center', service: 0,
    title: ['海上风场', 'Offshore wind farms'],
    kicker: 'OFFSHORE',
    alt: ['蓝绿色海面上风机叶片与运维船', 'Offshore turbine and a service vessel'],
    text: ['海上作业窗口有限。先用无人机筛查叶片外观，再把登机复检和维修集中到需要处理的位置。', 'When access windows are short, an aerial survey helps crews focus offshore visits on blades that need close inspection or repair.'],
    actions: [
      ['梳理历史记录，确认需要优先复查的机组。', 'Review the inspection history to prioritize turbines.'],
      ['结合出海窗口采集叶片影像，按机组归档。', 'Coordinate image capture with offshore access windows.'],
      ['把需登机核查的异常点汇总到同一份作业清单。', 'List the findings that need a hands-on follow-up.']
    ]
  },
  {
    id: 'onshore', image: ridge, focus: '72% center', service: 3,
    title: ['山地风场', 'Mountain wind farms'],
    kicker: 'ONSHORE',
    alt: ['沿山脊排列的白色风机与山间薄雾', 'Wind turbines on a misty mountain ridge'],
    text: ['机组沿山脊分布，转场耗时。按线路安排巡检和维修，把每台风机需要的人员、材料与复查内容列清楚。', 'On a ridgeline, travel between turbines takes time. Grouping work by route lets crews plan materials and follow-up checks for each stop.'],
    actions: [
      ['按山路通行条件和机组分布安排巡检顺序。', 'Plan the survey around road access and turbine locations.'],
      ['对照历史记录，标明有变化的缺陷位置。', 'Compare current and earlier records to locate changes.'],
      ['按作业线路汇总维修需求，逐台核对完工影像。', 'Group repairs by route and review completion images for each turbine.']
    ]
  }
]
export const applications = site.projects.length ? site.projects : scenarios
export const processSteps = [
  {
    title: ['现场采集', 'Survey'],
    text: ['确认机组与叶片编号，记录缺陷位置、现场照片和检测读数。', 'Identify the turbine and blade. Log the location, photographs and readings for each finding.']
  },
  {
    title: ['分析评估', 'Assess'],
    text: ['对照历史记录梳理变化，列出需要持续观察、复查或维修的部位。', 'Compare past records and identify areas to monitor, recheck or repair.']
  },
  {
    title: ['维修复核', 'Repair and verify'],
    text: ['按计划完成修复，回到同一位置复核，更新叶片的维护记录。', 'Carry out the repairs, verify the same locations and update the maintenance record.']
  }
]
export const metrics = site.metrics.length ? site.metrics : [
  { value: services.length, unit: ['项', ''], label: ['叶片运维服务', 'Blade services'] },
  { value: scenarios.length, unit: ['类', ''], label: ['典型风场环境', 'Wind farm settings'] },
  { value: processSteps.length, unit: ['步', ''], label: ['从巡检到复核', 'Steps from survey to review'] }
]
