import styles from './Sidebar.module.css'
import LogoContainer from './LogoContainer/LogoContainer';
import Search from './Search/Search'
import RouteSelect from './RouteSelect/RouteSelect';


const Sidebar = () => {
    return(
        <div>
            <div className={styles.sidebarContainer}>
                <LogoContainer />
                <Search />
                <RouteSelect />

            </div>

            <div>

            </div>
            
        </div>
    )
}

export default Sidebar;