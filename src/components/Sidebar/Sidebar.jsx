import styles from './Sidebar.module.css'
import LogoContainer from './LogoContainer/LogoContainer';
import Search from './Search/Search'


const Sidebar = () => {
    return(
        <div>
            <div className={styles.sidebarContainer}>
                <LogoContainer />
                <Search />

            </div>

            <div>

            </div>
            
        </div>
    )
}

export default Sidebar;