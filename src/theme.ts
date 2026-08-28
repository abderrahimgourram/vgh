export const floorThemes: Record<number, any> = {
  0: {
    bg1: '#020205',
    bg2: '#05050a',
    light: 'rgba(255,255,255,0.02)',
    accent: '#ffffff',
    text: '',
    title: ''
  },
  1: {
    bg1: '#060b19',
    bg2: '#0f172a',
    light: 'rgba(120,160,255,0.15)',
    accent: '#e2e8f0',
    text: 'نقطة التحول.',
    title: 'البداية',
    msgTitle: 'الصدفة الأجمل',
    msgText: 'لم أكن أعلم أن لحظة عابرة قد تعيد ترتيب عمري بالكامل.. كانت مجرد نظرة، لكنها استقرت في أعمق نقطة بقلبي.'
  },
  2: {
    bg1: '#110a24',
    bg2: '#1e163d',
    light: 'rgba(167,139,250,0.15)',
    accent: '#ddd6fe',
    text: 'خطوة بخطوة.',
    title: 'الفضول',
    msgTitle: 'تفاصيلكِ',
    msgText: 'مع كل يوم، كنت أكتشف فيكِ تفصيلاً جديداً يجعلني أقع في حبكِ من جديد.. وكأنكِ لغز خُلق ليُبهرني وحدي.'
  },
  3: {
    bg1: '#1f1029',
    bg2: '#3b1c4a',
    light: 'rgba(244,164,196,0.15)',
    accent: '#fbcfe8',
    text: 'شيء لا يُقاوم.',
    title: 'أول اهتمام',
    msgTitle: 'جاذبية الروح',
    msgText: 'لم يكن الأمر مجرد إعجاب، كان أشبه بروحين تعرفان بعضهما منذ زمن بعيد، وتلاقيتا أخيراً لتكتمل الصورة.'
  },
  4: {
    bg1: '#2d1124',
    bg2: '#501b38',
    light: 'rgba(253,186,161,0.15)',
    accent: '#ffedd5',
    text: 'هنا، الآن.',
    title: 'القرب',
    msgTitle: 'مساحتي الآمنة',
    msgText: 'بجواركِ، تتلاشى كل فوضى العالم.. صوتكِ، وضحكتكِ، ووجودكِ، هي الأشياء الوحيدة التي تمنحني السلام.'
  },
  5: {
    bg1: '#380a1e',
    bg2: '#5e102d',
    light: 'rgba(251,146,163,0.18)',
    accent: '#fce7f3',
    text: 'أعمق مما أظن.',
    title: 'التعلّق',
    msgTitle: 'يقين القلب',
    msgText: 'لم يعد حباً فقط، بل أصبح انتمائاً.. صرتِ جزءاً من أيامي، من أفكاري، ومن كل دعوة أرفعها للسماء.'
  },
  6: {
    bg1: '#2a203b',
    bg2: '#4a3b5c',
    light: 'rgba(253,230,195,0.2)',
    accent: '#fef3c7',
    text: 'هدوء الروح.',
    title: 'الأمان',
    msgTitle: 'الملاذ',
    msgText: 'حينما تعصف بي الأيام، أجد في عينيكِ ملجأي.. أنتِ لستِ مجرد شخص أحبه، أنتِ الديار التي أعود إليها دائماً.'
  },
  7: {
    bg1: '#3d1222',
    bg2: '#701a35',
    light: 'rgba(254,215,170,0.25)',
    accent: '#ffedd5',
    text: 'أنتِ وكفى.',
    title: 'الحب',
    msgTitle: 'اكتفاء',
    msgText: 'لا أريد من الدنيا شيئاً بعدكِ.. فقد وجدت فيكِ كل ما يسعدني، وكل ما يغنيني عن العالمين.'
  },
  8: {
    bg1: '#0f1026',
    bg2: '#1f1b4d',
    light: 'rgba(234,179,8,0.15)',
    accent: '#fef08a',
    text: 'دائماً وأبداً.',
    title: 'إلى الأبد',
    msgTitle: 'وعد الأيام',
    msgText: 'مهما دارت بنا الأيام، سيبقى مكاني هنا بجانبكِ.. هذا وعدي الذي لا تغيره السنين، ولا تمحوه المسافات.'
  },
  9: {
    bg1: '#f8fafc',
    bg2: '#e2e8f0',
    light: 'rgba(255,255,255,0.8)',
    accent: '#0f172a',
    text: '',
    title: 'رساله'
  }
};

export const applyTheme = (floor: number) => {
  const theme = floorThemes[floor] || floorThemes[1];
  const root = document.documentElement;
  root.style.setProperty('--bg1', theme.bg1);
  root.style.setProperty('--bg2', theme.bg2);
  root.style.setProperty('--light-color', theme.light);
  root.style.setProperty('--accent', theme.accent);
};

