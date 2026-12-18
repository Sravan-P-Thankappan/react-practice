import { NavLink } from 'react-router-dom';
import classes from './EventsNavigation.module.css';

function EventsNavigation() {
  return (
    <header className={classes.header}>
      <nav>
        <ul className={classes.list}>
          <li>                                                                          {/*end is for ending it's active feature bcoz event path is the parent */}
            <NavLink className={({ isActive }) => isActive ? classes.active : ''} to='' end>All Events</NavLink>  

          </li>
          <li>
            <NavLink className={({ isActive }) => isActive ? classes.active : ''} to='new'>New Events</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default EventsNavigation;
