import style from './Header.module.scss'
import headerIcon from './../../assets/headerIcon.png'
import userIcon from './../../assets/user.png'
import { Link, useMatch } from 'react-router-dom';


export default function Header() {

  const isVacancies = useMatch("/vacancies/*");
  const isAbout = useMatch("/about");

  return (
    <div className={style.header}>
      <div className={style["header-left"]}>
        <Link to='/vacancies/moscow'>
          <img src={headerIcon} alt="Логотип" />
        </Link>
      </div>

      <div className={style["header-center"]}>
        <Link to='/vacancies/moscow' className={`${style.vacancies} ${isVacancies ? style.active : ''}`}>
          Вакансии FE
          <span />
        </Link>
        <Link to='/about' className={`${style.about} ${isAbout ? style.active : ''}`}>
          <img src={userIcon} alt="Иконка пользователя" />
          Обо мне
          <span />
        </Link>
      </div>

      <div className={style["header-right"]} />
    </div>
  );
}