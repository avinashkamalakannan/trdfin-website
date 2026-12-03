import React from 'react';
import './Clients.css';

// Import client logos
import delusciaLogo from '../assets/clients/Deluscia.png';
import nexusLogo from '../assets/clients/Nexus.png';
import bfcLogo from '../assets/clients/bfc.png';
import consulvenLogo from '../assets/clients/consulven.png';
import eebedcsLogo from '../assets/clients/eebedcs.png';
import elslegalLogo from '../assets/clients/elslegal.svg';
import fastapizzaLogo from '../assets/clients/fastapizza.png';
import linkworldLogo from '../assets/clients/linkworld.png';
import qqwLogo from '../assets/clients/qqw.png';
import synergistLogo from '../assets/clients/synergist.png';
import hbdLogo from '../assets/clients/hbd.jpg';

const clientLogos = [
  { src: delusciaLogo, name: 'Deluscia' },
  { src: nexusLogo, name: 'Nexus' },
  { src: bfcLogo, name: 'BFC' },
  { src: consulvenLogo, name: 'Consulven' },
  { src: eebedcsLogo, name: 'EEBEDCS' },
  { src: elslegalLogo, name: 'ELS Legal' },
  { src: fastapizzaLogo, name: 'Fast A Pizza' },
  { src: linkworldLogo, name: 'Linkworld' },
  { src: qqwLogo, name: 'QQW' },
  { src: synergistLogo, name: 'Synergist' },
  { src: hbdLogo, name: 'HBD' }
];

const Clients: React.FC = () => {
  return (
    <section className="clients">
      <p className="clients-title">TRUSTED BY INDUSTRY LEADERS WORLDWIDE</p>
      <div className="clients-marquee-wrapper">
        <div className="clients-marquee-track">
          {[1, 2, 3].map((loopIdx) => (
            <React.Fragment key={loopIdx}>
              {clientLogos.map((client, idx) => (
                <div key={`${loopIdx}-${idx}`} className="client-logo-item">
                  <img src={client.src} alt={`${client.name} Logo`} className={`client-logo-img ${client.name.toLowerCase().replace(/\s+/g, '')}`} />
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
