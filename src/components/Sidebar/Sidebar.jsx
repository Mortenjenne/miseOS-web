import styles from './Sidebar.module.css'
import LogoContainer from './LogoContainer/LogoContainer';
import Search from './Search/Search'
import RouteSelect from './RouteSelect/RouteSelect';
import SidebarFooter from './SidebarFooter/SidebarFooter'
import { useState } from 'react';


const Sidebar = () => {

    const [collapsed, setCollapsed] = useState(false);

    const onToggle = () => {
        setCollapsed(!collapsed);
    }

    return(
        <div>
            <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
            <div className={styles.sidebarContainer}>
                <LogoContainer />
                <Search />
                <RouteSelect />
                <SidebarFooter collapsed={collapsed} onToggle={onToggle} />
            </div>
            </aside>
            
        </div>
    )
}

export default Sidebar;