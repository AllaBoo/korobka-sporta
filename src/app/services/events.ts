import { Injectable } from '@angular/core';
import { IEvent } from '../../../src/shared/interface';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Events {
  private readonly events: IEvent[] = [
    {
      name: '«ПОНЧИКИ И ГИРИ»',
      description: 'Соревнуемся, едим пончики, тягаем гири!',
      image: '/images/pages/main/events/3years.jpg',
      imagePosition: 'bottom',
      date: '2026-11-28',
      id: 0,
      info: `
      <p>«КОРОБКЕ СПОРТА» исполняется 3 года!🎂Отметим соревнованиями, проведем вместе время и посоревнуемся в классике кроссфита сила 💪 Соревнуемся за звания самых сильных, едим пончики, тягаем гири!</p>
      <p>«ПОНЧИКИ И ГИРИ»: твой шанс выйти на новый уровень!</p>
      <p>Программа: 4 комплекса на силу, скорость и технику. Категории: Scaled (Новички), Beginners (Любители)</p>
      <p>Что вас ждёт:</p>
      <ul>
        <li>Чёткие стандарты и понятные задания классического кроссфита</li>
<li>Судейство и контроль техники</li>
<li>Зона разминки и брифинги перед стартом</li>
<li>Поддержка и настоящая соревновательная атмосфера</li>
<li>Комплексы будут озвучены в день соревнований. Сделаем по красоте, готовьтесь ко всему!🤪 3-ий комплекс решающий, отборочный в финал</li>
      </ul>
      <p><a href="https://forms.gle/2mYDkgjFXwqqNVj66" target="_blank">Регистрация</a> и стандарты движений</a></p>
      <p>Количество мест ограничено — не откладывай регистрацию!</p>
      `,
    },
    {
      name: 'Тренировка‑вечеринка',
      description:
        'Это взрыв эмоций, море драйва и настоящий праздник в честь Восьмого дня весны! ',
      image: '/images/pages/main/events/8-march.jpg',
      info: `
<p>Мы устраиваем яркое событие для самых прекрасных — для вас, дорогие девушки! Веселье, движение, атмосфера радости и море позитивных впечатлений гарантированы.</p>
<p>Что вас ждёт:</p>
<ul>
	<li>зажигательная атмосфера в преддверии 8&nbsp;Марта</li>
	<li>профессиональный фотограф — чтобы запечатлеть ваши яркие эмоции и спортивные подвиги 📸;&nbsp;</li>
	<li>необычная праздничная тренировка — покажем, что спорт может быть весёлым и запоминающимся!&nbsp;</li>
	<li>работа в паре и борьба за звание одного из трёх победителей</li>
</ul>
<p>💘 Сделайте тренировку ещё веселее — пригласите друга!</p>
<p>Обладатели абонемента могут взять с собой +1 гостя бесплатно — да‑да, ваш друг или подруга смогут позаниматься вместе с вами БЕСПЛАТНААА! 🎀</p>
<p>Однако не откладывайте — запишитесь заранее, пока есть свободные места! Крайний срок — 16:00 пятницы!</p>
`,
      imagePosition: 'top left',
      date: '2026-03-07 11:00',
      id: 1,
    },
    {
      name: '«1000 тонн»',
      description:
        'Не меняем традиций кроссфита - залетаем в челлендж, но в своем формате! Как всегда 🚀',
      image: '/images/pages/main/events/event-1.jpg',
      imagePosition: 'top',
      date: '2025-12-27 11:00',
      id: 2,
    },
    {
      name: 'Новогодняя вечеринка',
      description:
        'Тренировка будет в образе👕👖 Берите атрибутику и готовьтесь быть красивыми',
      image: '/images/pages/main/events/event-2.jpg',
      imagePosition: 'top',
      date: '2025-12-13 17:00',
      id: 3,
    },
  ];
  selectedEventID: number | null = null;
  private selectedEventSubject = new Subject<IEvent | undefined>();
  selectedEvent$ = this.selectedEventSubject.asObservable();

  getEvents(): IEvent[] {
    return this.events;
  }

  selectEvent(id: number): void {
    this.selectedEventID = id;
    this.selectedEventSubject.next(this.events[id]);
  }

  deselectEvent(): void {
    this.selectedEventID = null;
    this.selectedEventSubject.next(undefined);
  }
}
