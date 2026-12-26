import { MenuIcons } from "../types";
import {
  type MenuItems,
  type FooterItems,
  type SolutionItems,
  type Announcement,
  type TargetCards,
  type AnimatedCircleType,
  type CircleImage,
  type CircleSector,
  type UniversalForm,
  type StatementItem,
  type SliderImages,
  type CompletedProjects,
  type News,
  ButtonText,
} from "../types";

import fruitStorageLg from "/src/assets/img/png/solution-fruit-storage-lg.webp";
import repertoryLg from "/src/assets/img/png/solution-repertory-lg.webp";
import coolingFans from "/src/assets/img/png/about-cooling-fans.webp";
import supportLg from "/src/assets/img/png/support-lg.webp";
import agree from "/src/assets/img/png/agree.webp";

import targetImgLg1 from "/src/assets/img/png/target-img1-lg.webp";
import targetImgLg2 from "/src/assets/img/png/target-img2-lg.webp";
import targetImgLg3 from "/src/assets/img/png/target-img3-lg.webp";

import circleCloud from "/src/assets/img/png/animated-circle-cloud.webp";
import circleSecurity from "/src/assets/img/png/animated-circle-security.webp";
import circleExpert from "/src/assets/img/png/animated-circle-expert.webp";
import circleFeedback from "/src/assets/img/png/animated-circle-feedback.webp";
import circleReliability from "/src/assets/img/png/animated-circle-reliability.webp";

import circleSector from "/src/assets/img/png/animated-circle-sector.webp";
import circleSectorSm from "/src/assets/img/png/animated-circle-sector-sm.webp";
import circleSectorTopSm from "/src/assets/img/png/animated-circle-sector-top-sm.webp";
import circleSectorBottomSm from "/src/assets/img/png/animated-circle-sector-bottom-sm.webp";

import circleCloudSm from "/src/assets/img/png/animated-circle-cloud-sm.webp";
import circleSecuritySm from "/src/assets/img/png/animated-circle-security-sm.webp";
import circleExpertSm from "/src/assets/img/png/animated-circle-expert-sm.webp";
import circleFeedbackSm from "/src/assets/img/png/animated-circle-feedback-sm.webp";
import circleReliabilitySm from "/src/assets/img/png/animated-circle-reliability-sm.webp";

import capabilityStatement from "/src/assets/img/png/capability-statement-bg.webp";
import statementAboutTitleImg from "/src/assets/img/png/statement-about-title-img.webp";

import competenceData from "/src/assets/img/png/competence-card-data-lg.webp";
import competenceEquipment from "/src/assets/img/png/competence-card-equipment-lg.webp";
import competenceDoor from "/src/assets/img/png/competence-card-door-lg.webp";
import competenceSoftware from "/src/assets/img/png/competence-card-software-lg.webp";
import competenceConsulting from "/src/assets/img/png/competence-card-consulting-lg.webp";
import competenceServices from "/src/assets/img/png/competence-card-services-lg.webp";

import slideImg1 from "/src/assets/img/png/slider/why-bg-lg.webp";
import slideImg2 from "/src/assets/img/png/slider/registration-page-bg-lg.webp";
import slideImg3 from "/src/assets/img/png/slider/maintenance-1.webp";
import slideImg4 from "/src/assets/img/png/slider/maintenance-2.webp";

import imgAnapa1 from "/src/assets/img/jpg/complete/anapa/1.webp";
import imgAnapa2 from "/src/assets/img/jpg/complete/anapa/2.webp";
import imgAnapa3 from "/src/assets/img/jpg/complete/anapa/3.webp";
import imgAnapa4 from "/src/assets/img/jpg/complete/anapa/4.webp";
import imgAnapa5 from "/src/assets/img/jpg/complete/anapa/5.webp";

import imgStavropol1 from "/src/assets/img/jpg/complete/stavropol/1.webp";
import imgStavropol2 from "/src/assets/img/jpg/complete/stavropol/2.webp";
import imgStavropol3 from "/src/assets/img/jpg/complete/stavropol/3.webp";
import imgStavropol4 from "/src/assets/img/jpg/complete/stavropol/4.webp";
import imgStavropol5 from "/src/assets/img/jpg/complete/stavropol/5.webp";

import imgCitrus1 from "/src/assets/img/jpg/complete/citrus/1.webp";
import imgCitrus2 from "/src/assets/img/jpg/complete/citrus/2.webp";
import imgCitrus3 from "/src/assets/img/jpg/complete/citrus/3.webp";
import imgCitrus4 from "/src/assets/img/jpg/complete/citrus/4.webp";

import imgChiller1 from "/src/assets/img/jpg/complete/chiller/1.webp";
import imgChiller2 from "/src/assets/img/jpg/complete/chiller/2.webp";
import imgChiller3 from "/src/assets/img/jpg/complete/chiller/3.webp";
import imgChiller4 from "/src/assets/img/jpg/complete/chiller/4.webp";

const videoNews1 =
  "https://refcom.hb.ru-msk.vkcloud-storage.ru/video/news/mp4/1.mp4";
const videoNews2 =
  "https://refcom.hb.ru-msk.vkcloud-storage.ru/video/news/mp4/2.mp4";
const videoNews3 =
  "https://refcom.hb.ru-msk.vkcloud-storage.ru/video/news/mp4/3.mp4";
const videoNews4 =
  "https://refcom.hb.ru-msk.vkcloud-storage.ru/video/news/mp4/4.mp4";

export const BASE_URL: string = "https://irina-23.ru";

export const MENU_ITEMS: MenuItems[] = [
  {
    id: 1,
    name: "Оборудование",
    slug: "equipment",
    items: [
      { id: 1, name: "Оборудование (подбор)", anchor: "#facilities" },
      { id: 2, name: "Оборудование (производство)", anchor: "#facilities" },
      { id: 3, name: "Холодильные двери", anchor: "#door" },
    ],
  },
  {
    id: 2,
    name: "Услуги",
    slug: "service",
    items: [
      { id: 1, name: "Проектирование", anchor: "#projection" },
      { id: 2, name: "Монтажные работы", anchor: "#installation" },
      { id: 3, name: "Пусконаладочные работы", anchor: "#maintenance" },
      { id: 4, name: "Сервисное обслуживание", anchor: "#handling" },
    ],
  },
  {
    id: 3,
    name: "",
    icon: MenuIcons,
    items: [],
  },
  {
    id: 4,
    name: "Реализованные проекты",
    slug: "complete",
    items: [
      { id: 1, name: "Фруктохранилище (Анапский район)", segment: "anapa" },
      {
        id: 2,
        name: "Мясоперерабатывающий комплекс (Ставропольский край)",
        segment: "stavropol",
      },
      {
        id: 3,
        name: "Склад хранения цитрусовых (Краснодарский край)",
        segment: "citrus",
      },
      {
        id: 4,
        name: "Чиллер завод ТМ Кубаночка (Краснодарский край)",
        segment: "chiller",
      },
    ],
  },
  {
    id: 5,
    name: "Контакты",
    slug: "contact",
    items: [
      { id: 1, name: "Наши координаты", anchor: "#link" },
      { id: 2, name: "Форма обратной связи" },
    ],
  },
  {
    id: 6,
    name: ButtonText.Login,
    exit: ButtonText.Exit,
    items: [],
  },
];

export const SOLUTION_ITEMS: SolutionItems = {
  title: (index: number): string => (!index ? "Наши решения" : ""),
  subtitle: (index: number): string =>
    !index ? "Фрукто и овощехранилища" : "Складские комплексы ",
  description: (index: number): string =>
    !index
      ? "Оптимальные и надежные решения. Профессиональное проектирование. Индивидуальный подход."
      : "Любые размеры, объем и сложность. Масштабируемость. Учёт климатических условий и иных факторов.",
  image: (index: number): string => (!index ? fruitStorageLg : repertoryLg),
};

export const ANNOUNCEMENT: Announcement = {
  about: {
    id: 1,
    title: "Откройте REFCOM ENGINE.",
    subTitle:
      "RefCom ENGINE. специализируется на проектировании, монтаже, наладке, автоматизации и обслуживании высоконагруженных холодильных систем. Нестандартные решения для Вашего бизнеса.",
    link: "Узнать подробнее",
    image: coolingFans,
  },
  service: {
    id: 2,
    title: "Сервис",
    subTitle:
      "Обслуживание и ремонт, сопровождение реализованных проектов, техническая реновация.",
    floatingButton: "Оставить заявку",
    image: "",
    marquee: "",
  },
  support: {
    id: 3,
    title: "Индивидуальный подход и поддержка",
    subTitle: "RefCom ENGINE.  открыт для предложений и новых идей.",
    floatingButton: "Узнать подробнее",
    image: supportLg,
  },
  target: {
    id: 4,
    title: "Как мы достигаем целей",
    subTitle:
      "Полностью погружаемся в процесс начиная с этапа проектирования. Предлагаем только оптимальные решения.",
  },
  why: {
    id: 5,
    title: "Почему REFCOM?",
  },
  partners: {
    id: 6,
    title: "Наши партнеры",
    subTitle:
      "Компания Agree - автоматизация процессов в промышленном хранении овощей",
    adress: "город Астрахань, 1-й проезд Рождественского, д. 1/А",
    phone: "8 (800) 300-38-17",
    web: "agree.com.ru",
    floatingButton: "О компании",
    image: agree,
  },
};

export const TARGET_CARDS: TargetCards<string>[] = [
  {
    id: 1,
    title: "Высокотехнологичное оборудование",
    image: targetImgLg1,
  },
  {
    id: 2,
    title: "Квалифицированные кадры",
    image: targetImgLg2,
  },
  {
    id: 3,
    title: "Высокий уровень автоматизации",
    image: targetImgLg3,
  },
];

export const ANIMATED_CIRCLE: AnimatedCircleType<CircleImage, CircleSector>[] =
  [
    {
      id: 1,
      title: "Технологичность",
      image: { large: circleCloud, small: circleCloudSm },
      sector: {
        large: circleSector,
        small: {
          top: circleSectorTopSm,
          center: circleSectorSm,
          bottom: circleSectorBottomSm,
        },
      },
    },
    {
      id: 2,
      title: "Реновация и масштабирование",
      image: { large: circleSecurity, small: circleSecuritySm },
      sector: {
        large: circleSector,
        small: {
          top: circleSectorTopSm,
          center: circleSectorSm,
          bottom: circleSectorBottomSm,
        },
      },
    },
    {
      id: 3,
      title: "Экспертная поддержка",
      image: { large: circleExpert, small: circleExpertSm },
      sector: {
        large: circleSector,
        small: {
          top: circleSectorTopSm,
          center: circleSectorSm,
          bottom: circleSectorBottomSm,
        },
      },
    },
    {
      id: 4,
      title: "Обратная связь",
      image: { large: circleFeedback, small: circleFeedbackSm },
      sector: {
        large: circleSector,
        small: {
          top: circleSectorTopSm,
          center: circleSectorSm,
          bottom: circleSectorBottomSm,
        },
      },
    },
    {
      id: 5,
      title: "Надежность",
      image: { large: circleReliability, small: circleReliabilitySm },
      sector: {
        large: circleSector,
        small: {
          top: circleSectorTopSm,
          center: circleSectorSm,
          bottom: circleSectorBottomSm,
        },
      },
    },
  ];

export const FOOTER_ITEMS: FooterItems = {
  title: "REFCOM ENGINEERING",
  menuItems: [
    { id: 1, name: "О компании", routeId: "contact", anchor: "#link" },
    {
      id: 2,
      name: "Компетенции",
      routeId: "competence",
      anchor: "#projection",
    },
    { id: 3, name: "Видео", slug: "media" },
    { id: 4, name: "Работы", slug: "media", routeId: "anapa" },
    { id: 5, name: "Контакты", routeId: "contact", anchor: "#link" },
  ],
  copyright: "Copyright © 2025. REFCOM ENGINEERING. Все права защищены.",
};

export const MARQUEE_ITEMS = {
  exploitation: "Эксплуатационный<br />анализ",
  automation: "Автоматизация &<br />оптимизация",
  reliability: "Надежные<br />решения",
  support: "Поддержка<br />клиентов",
};

export const UNIVERSAL__FORM: UniversalForm[] = [
  {
    emailField: "",
    label: "Email",
    name: "email",
  },
  {
    passwordField: "",
    label: "Пароль",
    name: "password",
  },
  {
    nameField: "",
    label: "Имя",
    name: "name",
  },
  {
    organizationField: "",
    label: "Организация",
    name: "organization",
  },
  {
    positionField: "",
    label: "Должность",
    name: "position",
  },
  {
    phoneField: "",
    label: "Телефон",
    name: "phone",
  },
  {
    textAreaField: "",
    label: "Комментарий",
    name: "textarea",
  },
];

export const STATEMENT_ITEMS: StatementItem[] = [
  {
    info: {
      adress: {
        title: "Наш адрес",
        subtitle: "город Краснодар, улица Красных Партизан, дом 28",
      },
      contacts: {
        name: "link",
        title: "Наши контакты",
        subtitle: {
          phone: "+7 (918) 330-33-41",
          email: "info@refcom-eng.ru",
          web: "www.refcom-eng.ru",
        },
      },
    },
    capability: {
      title: "Наши возможности",
      image: capabilityStatement,
    },
    about: {
      title: "REFCOM ENG.",
      image: statementAboutTitleImg,
      announce: [
        {
          id: 1,
          title: "Технологическое превосходство",
          description:
            "Мы используем передовые технологии и инженерные решения, \
              чтобы создавать холодильное оборудование, соответствующее самым \
              высоким стандартам эффективности и надежности.",
        },
        {
          id: 2,
          title: "Разнообразие продукции",
          description:
            "Наш каталог включает \
              в себя широкий спектр холодильных систем для различных отраслей, \
              начиная от промышленных холодильных камер до специализированных \
              холодильных установок.",
        },
        {
          id: 3,
          title: "Энергоэффективность",
          description:
            "Мы стремимся к устойчивости и ответственному потреблению энергии. \
                Все наши изделия отличаются высокой энергоэффективностью, \
                способствуя снижению эксплуатационных расходов.",
        },
        {
          id: 4,
          title: "Индивидуальные решения",
          description:
            "Наша компания готова предложить индивидуальные решения под ключ, учитывая \
            потребности каждого клиента. Мы работаем над проектами любого масштаба, \
                предоставляя полный цикл услуг от проектирования до монтажа.",
        },
      ],
    },
    competence: {
      name: "competence",
      title: "Наши компетенции",
      cards: [
        {
          id: 1,
          name: "projection",
          image: competenceData,
          title: "Проектирование",
          description:
            "Реализуем процесс, который определяет структуру, функциональность и \
            внешний вид будущего строения.",
          items: [
            { id: 1, item: "Оптимизация ресурсов" },
            { id: 2, item: "Предотвращение ошибок" },
            { id: 3, item: "Улучшение качества результата" },
            { id: 4, item: "Эффективное использование времени" },
            { id: 5, item: "Лучшее понимание задачи" },
            { id: 6, item: "Формирование общего видения" },
            { id: 7, item: "Снижение рисков" },
          ],
        },
        {
          id: 2,
          name: "facilities",
          image: competenceEquipment,
          title: "Оборудование",
          description:
            "Выбираем холодильное оборудование. Производим компрессорно-ресиверные, компрессорно-конденсаторные \
            агрегаты индивидуально под ваши цели.",
          items: [
            { id: 1, item: "Использование самых современных технологий" },
            { id: 2, item: "Соблюдение строгих стандартов качества" },
            {
              id: 3,
              item: "Широкое разнообразие моделей и конфигураций оборудования",
            },
            {
              id: 4,
              item: "Постоянное обновление оборудования в соответствии с последними тенденциями",
            },
            {
              id: 5,
              item: "Постоянное развитие в условиях конкурентной среды",
            },
          ],
        },
        {
          id: 3,
          name: "door",
          image: competenceDoor,
          title: "Холодильные двери",
          description:
            "Подбираем холодильные двери, играющие ключевую роль в поддержании эффективности и функциональности холодильных камер и морозильных помещений.",
          items: [
            { id: 1, item: "Энергосбережение" },
            { id: 2, item: "Стабильное поддержание температуры" },
            {
              id: 3,
              item: "Снижение риска конденсации",
            },
            {
              id: 4,
              item: "Улучшение условий работы персонала",
            },
            {
              id: 5,
              item: "Безопасность хранения",
            },
            {
              id: 6,
              item: "Продление срока службы оборудования",
            },
          ],
        },
        {
          id: 4,
          name: "installation",
          image: competenceSoftware,
          title: "Монтажные работы",
          description:
            "Обеспечиваем безопасность и долговечность \
            объектов, способствуют экономии средств и ресурсов.",
          items: [
            { id: 1, item: "Монтаж теплообменного оборудования" },
            { id: 2, item: "Монтаж холодильных агрегатов" },
            {
              id: 3,
              item: "Подключение трубопроводов",
            },
            {
              id: 4,
              item: "Монтаж кабеленесущих систем",
            },
            {
              id: 5,
              item: "Пусконаладочные работы",
            },
          ],
        },
        {
          id: 5,
          name: "maintenance",
          image: competenceConsulting,
          title: "Пусконаладочные работы",
          description:
            "Производим с целью выявить и устранить \
            любые неисправности перед тем, как система начнет работать в полную силу.",
          items: [
            { id: 1, item: "Проверка монтажа" },
            { id: 2, item: "Вакуумирование" },
            {
              id: 3,
              item: "Наполнение системы хладагентом",
            },
            {
              id: 4,
              item: "Пуск системы",
            },
            {
              id: 5,
              item: "Настройка параметров",
            },
          ],
        },
        {
          id: 6,
          name: "handling",
          image: competenceServices,
          title: "Сервисное обслуживание",
          description:
            "Обеспечиваем поддержание работоспособности и продолжительного срока службы созданных нами объектов.",
          items: [
            { id: 1, item: "Повышение надежности оборудования" },
            { id: 2, item: "Экономия ресурсов" },
            {
              id: 3,
              item: "Повышение эффективности установок",
            },
            {
              id: 4,
              item: "Повышение безопасности работы",
            },
            {
              id: 5,
              item: "Продление срока службы оборудования",
            },
          ],
        },
      ],
    },
  },
];

export const SLIDER_IMAGES: SliderImages[] = [
  {
    id: 1,
    img: slideImg1,
  },
  {
    id: 2,
    img: slideImg2,
  },
  {
    id: 3,
    img: slideImg3,
  },
  {
    id: 4,
    img: slideImg4,
  },
];

export const COMPLETED_PROJECTS: CompletedProjects = {
  anapa: [
    {
      id: 1,
      img: imgAnapa1,
      title:
        "Фруктохранилище, расположенное по адресу: станица Анапская, Анапского района, \
        Краснодарского края.",
      description:
        "Фруктохранилище предназначено для единовременного хранения яблок общей массой 5000 тонн \
        (20 камер по 250 тонн). Сорт яблок: Гала, Голден Делишес, Фуджи, Ред Делишес, Гренни Смит.",
    },
    {
      id: 2,
      img: imgAnapa2,
      title: "Выполненные работы",
      description:
        "Разработка концепции систем холодоснабжения и проектирование, стадия П и РД. \
                    Изготовление и поставка компрессорных агрегатов, на базе компрессоров \
                    REFCOMP. Поставка и монтаж откатных холодильных дверей для камер с \
                    регулируемой газовой средой ОД (ГС), производство завод Ирбис (Россия).",
    },
    {
      id: 3,
      img: imgAnapa3,
      title: "Выполненные работы",
      description:
        "Поставка теплообменного оборудования SARBUZ (Турция), фруктовой серии для хранения \
                    овощей и фруктов, в которых предусмотрен «плачущий» режим работы без оттайки. \
                    В этом режиме обеспечиваются лучшие условия для хранения свежих фруктов и овощей \
                    с повышенной влажностью и минимальной усушкой, а также осуществляется экономия электроэнергии на ТЭНах оттайки.",
    },
    {
      id: 4,
      img: imgAnapa4,
      title: "Выполненные работы",
      description:
        "Разработка ПО для PLC контроллеров Schneider (Touch панель с графическим дисплеем), \
      для управления компрессорами, воздушным конденсатором и воздухоохладителями, а также с возможностью \
      вывода и записи аварийных и рабочих параметров. монтажные и пусконаладочные работы систем \
      Система диспетчеризации и удалённого доступа SCADA на два рабочих места.",
    },
    {
      id: 5,
      img: imgAnapa5,
      title: "Реализованы следующие энергоэффективные решения",
      description:
        "Адаптивное управление температурой конденсации в зависимости от температуры \
                    окружающей среды. Автоматический выбор температуры кипения хладагента в \
                    зависимости от параметров перегрева на испарителях и непосредственно на \
                    компрессорах. Система работы воздухоохладителей без оттайки «плачущий \
                    режим» без ТЭНов оттайки.",
    },
  ],
  stavropol: [
    {
      id: 1,
      img: imgStavropol1,
      title: "Мясоперерабатывающий комплекс (Ставропольский край).",
      description:
        "Камера шоковой заморозки предназначена для замораживания 14 тонн полуфабрикатов в сутки.",
    },
    {
      id: 2,
      img: imgStavropol2,
      title: "Выполненные работы",
      description:
        "Разработка концепции системы холодоснабжения и проектирование, стадия П и РД.",
    },
    {
      id: 3,
      img: imgStavropol3,
      title: "Выполненные работы",
      description:
        "Изготовление центральной холодильной машины (ЦХМ) на собственном производстве, на базе винтовых компрессоров REFCOMP SW3L 7000.",
    },
    {
      id: 4,
      img: imgStavropol4,
      title: "Выполненные работы",
      description:
        "Поставка теплообменного оборудования. Монтажные и пусконаладочные работы холодильной системы.",
    },
    {
      id: 5,
      img: imgStavropol5,
      title: "Выполненные работы",
      description:
        "Сервисное обслуживание поставленного холодильного оборудования.",
    },
  ],
  citrus: [
    {
      id: 1,
      img: imgCitrus1,
      title: "Склад хранения цитрусовых (Краснодарский край).",
      description:
        "Холодильный склад общей площадью 4 000 м 2 для хранения цитрусовых. \
        Общая холодопроизводительность 900 кВт.",
    },
    {
      id: 2,
      img: imgCitrus2,
      title: "Выполненные работы",
      description:
        "Разработка концепции системы холодоснабжения, расчёт холодильной мощности.",
    },
    {
      id: 3,
      img: imgCitrus3,
      title: "Выполненные работы",
      description:
        "Изготовление центральной холодильной машины (ЦХМ) на собственном производстве, \
                    на базе поршневых компрессоров REFCOMP.",
    },
    {
      id: 4,
      img: imgCitrus4,
      title: "Выполненные работы",
      description:
        "Поставка теплообменного оборудования. Монтажные и пусконаладочные работы \
                    холодильной системы. Сервисное обслуживание поставленного холодильного оборудования.",
    },
  ],
  chiller: [
    {
      id: 1,
      img: imgChiller1,
      title:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
      description:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
    },
    {
      id: 2,
      img: imgChiller2,
      title:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
      description:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
    },
    {
      id: 3,
      img: imgChiller3,
      title:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
      description:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
    },
    {
      id: 4,
      img: imgChiller4,
      title:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
      description:
        "Чиллер на базе компрессора BITZER 6FE-50 (82 кВт) завод ТМ Кубаночка \
                (х. Октябрьский, Краснодарский край).",
    },
  ],
};

export const REFCOM_NEWS: News[] = [
  {
    id: 1,
    name: "kanevskoy",
    video: videoNews1,
    title: "Конец мая 2025 года",
    description:
      "Осуществлён ввод в эксплуатацию холодильного склада в станице \
      Каневской холодопроизводительностью 105 кВт",
  },
  {
    id: 2,
    name: "aggregate",
    video: videoNews2,
    title: "Лето 2025 года",
    description:
      "Изготовление однокомпрессорных низкотемпературных винтовых агрегатов \
      холодопроизводительностью 90 кВт",
  },
  {
    id: 3,
    name: "rostov",
    video: videoNews3,
    title: "Лето 2025 года",
    description:
      "Осуществлён ввод в эксплуатацию склада хранения мороженого в городе \
      Ростов-на-Дону на 450 паллетомест",
  },
  {
    id: 4,
    name: "kabardino",
    video: videoNews4,
    title: "Лето 2025 года",
    description:
      "Осуществлён ввод в эксплуатацию камеры хранения яблок в Республике \
      Кабардино-Балкария вместимостью 250 тонн",
  },
];
