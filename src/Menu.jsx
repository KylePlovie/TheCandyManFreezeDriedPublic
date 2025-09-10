import './Menu.css'; 
import TartsImg from './assets/Tarts.JPG';
import ClustersImg from './assets/Clusters.jpg';
import SpreesImg from './assets/Sprees.JPEG'; 
import BananasImg from './assets/Bananas.jpg'; 
import HoneyBitsImg from './assets/HoneyBits.jpg'; 
import LaffysImg from './assets/Laffys.jpg';
import JolliesImg from './assets/Jollies.jpg';  
import MangosImg from './assets/Mangos.jpg';
import RaspberriesImg from './assets/Raspberries.jpg';    
import SaltwaterImg from './assets/Saltwater.jpg'; 
import SkittlesImg from './assets/skittles.jpg';  
import SauceImg from './assets/AppleSauce.jpg';  


const candyList = [
  { name: 'Cosmic Tarts', image: TartsImg },
  { name: 'Galaxy Clusters', image: ClustersImg },
  { name: 'Cosmic Gems', image: SpreesImg },
  { name: 'Bananas', image: BananasImg },
  { name: 'Honey Bits', image: HoneyBitsImg },
  { name: 'Laffys', image: LaffysImg },
  { name: 'Jollies', image: JolliesImg },
  { name: 'Mangos', image: MangosImg },
  { name: 'Raspberries', image: RaspberriesImg },
  { name: 'Saltwater Taffies', image: SaltwaterImg },
  { name: 'Rainbow Bites', image: SkittlesImg },
  { name: 'AppleSauce', image: SauceImg },
];

function Menu() {
  return (
    <div className="menu-page">
      <h1 className="menu-title">Our Menu</h1>
      <div className="menu-grid">
        {candyList.map((item, index) => (
          <div className="menu-item" key={index}>
            <img src={item.image} alt={item.name} className="menu-image" />
            <div className="menu-name">{item.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;