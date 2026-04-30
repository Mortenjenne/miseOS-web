
const MenuItemCard = ( {menuItem} ) => {

    return(
        <div>
        <h3>{menuItem.station[name]}</h3>
        <h4>{menuItem.nameDA}</h4>
        <p>{menuItem.descriptionDA}</p>
        </div>
    )
}