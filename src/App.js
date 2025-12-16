import './App.css';
import Navee from './components/Navee';
import Main1 from './components/Main1';
import Main2 from './components/Main2';
import Main3 from './components/Main3';
import { useState } from 'react';
import Trailer from './components/Trailer';
import { Routes, Route } from 'react-router-dom';

function App() {

const [movies, setmovies] = useState([
  { id:1,
    name:"Shadow And Bone",
    image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABcnDfHCthFrfBAEITJ8gwlSoS3uuYqbJpwPa0ktxkJc3uFzIk8e46kEoUwmLc1EYVRnAi8LbN6Rc418QK6r9iCQCnCqrv7mrN6s.jpg?r=059" ,
    desc:"A young woman with newfound powers tries to save her lands from a powerful and evil force.",
  },

  {id:2,
    name:"Troll2",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdK6rbetVAKv4-u_BbdssEC47WRyHGtxMJj4-03iUooTrRcy_E4uNI2cnq2VE8qH70thVLkBVSu73xHcfIHZTIgaUKuhCYmLiuBB7hfqyp-jFrwVrvIC_PdxMtgs0x14K1NNTkPoMO_f0aRoTb-eqvafpz_N2G6FxsZJKofigHQ.jpg?r=949" ,
    desc:"When a new troll wreaks havoc across the country, Nora, Andreas and Major Kris embark on their most perilous mission yet.",
 },

  {id:3,
    name:"Vikings Valhalla",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABelABUxzX5PYZ5aY73D1SvQeLpHRiXAKd5RIQ7Bml9Po0T7gRrHgIC0zeKD0ae_K2p6sOflrRfOumlr8COkF0mrLohjNx6NDsys.jpg?r=893" ,
    desc:"Follows the adventures of some of the most famous Vikings who ever lived.",
  },

  {id:4,
    name:"Uglies",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABVL2nQRVsX7G66McBVIC3ghjOLBFttSwZrtewM9n_Pi-Movy2pxc20wmlWBeE7UcEaaSxZVP4CXDpaiYRCUkjMSIRLY5H_raOtA.jpg?r=d4f" ,
    desc:"  When a new troll wreaks havoc across the country, Nora, Andreas and Major Kris embark on their most perilous mission yet.",
  },

  {id:5,
    name:"Fast and Furious 8",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQ5J0o9q2EdusGkWujcg9JMyLWKkX_W43hc8h6v03zANXH4NZfPhfAbK7pP3qdJTQrCMq4zm61fl_lSfJUSXQcDpAvw5XMYdRoE.webp?r=694" ,
    desc:" Dom and Letty's honeymoon is interrupted when a mysterious woman seduces Dom into the world of crime he had left behind.",
  },

  {id:6,
    name:"The mother",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUC3hRvQxl453aNYHRPVxmV6DCOIMuSEW8MhlQtO281Ee-K_e8o3qch8vLe3wIEtBFbfEerb4REPWSLb7WVxZv__VSncbg2NfM8.jpg?r=d13" ,
    desc:"A deadly assassin comes out of hiding to protect the daughter she gave up years ago.",
  },

  {id:7,
    name:"Lusifer",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABfUq9xIaQAY8jhVrRsqfNB4v88PjQLJ1nmmSzRsuKpUbwX_plXUTtFNHZ_iCdB3EBcZX2BcXO7tpn60KBleVxzwZCnIufCMKPcw.jpg?r=31e" ,
    desc:"The Devil relocates to Los Angeles, where he opens a luxurious nightclub and forms a connection with a homicide detective.",
  },

  {id:8,
    name:"Manifest",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABTybtxCiPvJN2QewNAZeYq-vAkNQfUstQ0b8MbvYpN3cz4DG80TD2IhSmN2PGCxdzKguI_7H3sWpzxbbEjtJBve3H8KgKUJqCSQ.jpg?r=f18" ,
    desc:"After a turbulent flight, passengers on Montego Air Flight 828 discover five years have passed in what felt like a few hours.",
  },

  {id:9,
    name:"Vampire Diaries",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABTEDUIbOtFJ0bC9QZeywGhOM2kLklViV80FHqhClQpRqhjEytvPh9TMxYRZRHDJtjt0NiZC-czNkc2OSj6sS__prM9Usargln-0.webp?r=345" ,
    desc:"Follows the life of Elena Gilbert, a teenage girl who falls in love with a 162-year-old vampire named Stefan Salvatore.",
  },

  {id:10,
    name:"Breaking Bad",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABafEkwgV-ddaqb-IzfVJPCI7Kc4kSddq7NjUsnrOePu5t6IicZvd_lkxEjYiQkQ2sIpsVBC7Gk653tPkWAy9X9ef9dg3q7LDLpg.webp?r=c30" ,
    desc:"A high school chemistry teacher turned methamphetamine producer navigates the dangers of the criminal underworld.",
  },

  {id:11,
    name:"The glory",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABaQAJYUoMDzoAip221zsbxZGDG5eVSZMXj1J6b_xKpS6WGkOi4SnnQTUxxCP6NG7LBES9IUKiiuqFplTO6Jqu5o6Eukz2912IbM.jpg?r=e21" ,
    desc:"A woman who was brutally bullied in high school seeks revenge against her tormentors years later.",
  },

  {id:12,
    name:"Cobra Kai",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdUnOxPAw-OEHNWh53m749mU7RnQVBjPicOk9jds7DjOoNf1cZ4VdglhWU4LqcipKswOisXmgtZghCIZ1aK1942XF-NkgzICqTU.jpg?r=bab" ,
    desc:"Decades after their 1984 All Valley Karate Tournament bout, Johnny Lawrence seeks redemption by reopening the Cobra Kai dojo.",
  },

  {id:13,
    name:"Squid Game",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABci49DVZbJ06evsUrJP57I81d5vs-vbyBHH4lAVFAJWDeZychtL1pyDtx6XN_fjjNs57fPDfmToMQZ-dyCbRxcu169VaB92wXck.jpg?r=11e" ,
    desc:"Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize, but the stakes are deadly.",
  },

  {id:14,
    name:"Zombieland",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABa8-rISJ4VxWRbKFntNjqmUa41F53pk_Azst3saAX6EnlId9hlqARrsbOpz17kjqFSiXX65fSgL4d2a77SqP7TRd_0RlhnMex8g.webp?r=84d" ,
    desc:"A shy student trying to reach Ohio teams up with a gun-toting tough guy, a pair of sisters and a celeb-obsessed kid to survive a zombie apocalypse.",
  },

  {id:15,
    name:"The Witcher",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABf9jB60-jujVgdXSP1D12FsA6t_MXZ1BjH9WlzR0gRRQvM5Whn5nytacnKyYSabCCEM9U0LdsiOROnFpJ22s66dhRbv1Dv3Tvjk.jpg?r=459" ,
    desc:"Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
  },

  {id:16,
    name:"La Casa De Papel",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABawM5S1NsS5JsK3Mc-UMQ3OSshxCavTkGwukP8wjl5WF0E0iplK25KYpEIhlojvWTs76n6Qk7n6I-DjoaFodEiRW9cxxqXssmNk.jpg?r=c9f" ,
    desc:"A criminal mastermind who goes by 'The Professor' plans the biggest heist in recorded history to print billions of euros in the Royal Mint of Spain.",
  },

  {id:17,
    name:"ragnarok",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABf90t6loHKXnfiw3lzC3sAEkHtz0OFcg56PPFuZBWhbpnGCIKOQcNExLu4F_v9BWqvwwNUNOy0S8AZG3Bf8BkwxaUOq7mMfMs7U.jpg?r=5fc" ,
    desc:"A small Norwegian town experiencing warm winters and violent downpours seems to be headed for another Ragnarok -- unless someone intervenes.",
  },

  
])



const [moviess, ] = useState([
  {id:1,
    name:"Shadow And Bone",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABcnDfHCthFrfBAEITJ8gwlSoS3uuYqbJpwPa0ktxkJc3uFzIk8e46kEoUwmLc1EYVRnAi8LbN6Rc418QK6r9iCQCnCqrv7mrN6s.jpg?r=059" ,
    desc:"A young woman with newfound powers tries to save her lands from a powerful and evil force.",
  },

  {
    id:2,
    name:"Troll2",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdK6rbetVAKv4-u_BbdssEC47WRyHGtxMJj4-03iUooTrRcy_E4uNI2cnq2VE8qH70thVLkBVSu73xHcfIHZTIgaUKuhCYmLiuBB7hfqyp-jFrwVrvIC_PdxMtgs0x14K1NNTkPoMO_f0aRoTb-eqvafpz_N2G6FxsZJKofigHQ.jpg?r=949" ,
    desc:"When a new troll wreaks havoc across the country, Nora, Andreas and Major Kris embark on their most perilous mission yet.",
 },

  {id:3,
    name:"Vikings Valhalla",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABelABUxzX5PYZ5aY73D1SvQeLpHRiXAKd5RIQ7Bml9Po0T7gRrHgIC0zeKD0ae_K2p6sOflrRfOumlr8COkF0mrLohjNx6NDsys.jpg?r=893" ,
    desc:"Follows the adventures of some of the most famous Vikings who ever lived.",
  },

  {id:4,
    name:"Uglies",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABVL2nQRVsX7G66McBVIC3ghjOLBFttSwZrtewM9n_Pi-Movy2pxc20wmlWBeE7UcEaaSxZVP4CXDpaiYRCUkjMSIRLY5H_raOtA.jpg?r=d4f" ,
    desc:"  When a new troll wreaks havoc across the country, Nora, Andreas and Major Kris embark on their most perilous mission yet.",
  },

  {id:5,
    name:"Fast and Furious 8",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABQ5J0o9q2EdusGkWujcg9JMyLWKkX_W43hc8h6v03zANXH4NZfPhfAbK7pP3qdJTQrCMq4zm61fl_lSfJUSXQcDpAvw5XMYdRoE.webp?r=694" ,
    desc:" Dom and Letty's honeymoon is interrupted when a mysterious woman seduces Dom into the world of crime he had left behind.",
  },

  {id:6,
    name:"The mother",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABUC3hRvQxl453aNYHRPVxmV6DCOIMuSEW8MhlQtO281Ee-K_e8o3qch8vLe3wIEtBFbfEerb4REPWSLb7WVxZv__VSncbg2NfM8.jpg?r=d13" ,
    desc:"A deadly assassin comes out of hiding to protect the daughter she gave up years ago.",
  },

  {id:7,
    name:"Lusifer",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABfUq9xIaQAY8jhVrRsqfNB4v88PjQLJ1nmmSzRsuKpUbwX_plXUTtFNHZ_iCdB3EBcZX2BcXO7tpn60KBleVxzwZCnIufCMKPcw.jpg?r=31e" ,
    desc:"The Devil relocates to Los Angeles, where he opens a luxurious nightclub and forms a connection with a homicide detective.",
  },

  {id:8,
    name:"Manifest",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABTybtxCiPvJN2QewNAZeYq-vAkNQfUstQ0b8MbvYpN3cz4DG80TD2IhSmN2PGCxdzKguI_7H3sWpzxbbEjtJBve3H8KgKUJqCSQ.jpg?r=f18" ,
    desc:"After a turbulent flight, passengers on Montego Air Flight 828 discover five years have passed in what felt like a few hours.",
  },

  {id:9,
    name:"Vampire Diaries",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABTEDUIbOtFJ0bC9QZeywGhOM2kLklViV80FHqhClQpRqhjEytvPh9TMxYRZRHDJtjt0NiZC-czNkc2OSj6sS__prM9Usargln-0.webp?r=345" ,
    desc:"Follows the life of Elena Gilbert, a teenage girl who falls in love with a 162-year-old vampire named Stefan Salvatore.",
  },

  {id:10,
    name:"Breaking Bad",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABafEkwgV-ddaqb-IzfVJPCI7Kc4kSddq7NjUsnrOePu5t6IicZvd_lkxEjYiQkQ2sIpsVBC7Gk653tPkWAy9X9ef9dg3q7LDLpg.webp?r=c30" ,
    desc:"A high school chemistry teacher turned methamphetamine producer navigates the dangers of the criminal underworld.",
  },

  {id:11,
    name:"The glory",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABaQAJYUoMDzoAip221zsbxZGDG5eVSZMXj1J6b_xKpS6WGkOi4SnnQTUxxCP6NG7LBES9IUKiiuqFplTO6Jqu5o6Eukz2912IbM.jpg?r=e21" ,
    desc:"A woman who was brutally bullied in high school seeks revenge against her tormentors years later.",
  },

  {id:12,
    name:"Cobra Kai",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdUnOxPAw-OEHNWh53m749mU7RnQVBjPicOk9jds7DjOoNf1cZ4VdglhWU4LqcipKswOisXmgtZghCIZ1aK1942XF-NkgzICqTU.jpg?r=bab" ,
    desc:"Decades after their 1984 All Valley Karate Tournament bout, Johnny Lawrence seeks redemption by reopening the Cobra Kai dojo.",
  },

  {id:13,
    name:"Squid Game",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABci49DVZbJ06evsUrJP57I81d5vs-vbyBHH4lAVFAJWDeZychtL1pyDtx6XN_fjjNs57fPDfmToMQZ-dyCbRxcu169VaB92wXck.jpg?r=11e" ,
    desc:"Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize, but the stakes are deadly.",
  },

  {id:14,
    name:"Zombieland",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABa8-rISJ4VxWRbKFntNjqmUa41F53pk_Azst3saAX6EnlId9hlqARrsbOpz17kjqFSiXX65fSgL4d2a77SqP7TRd_0RlhnMex8g.webp?r=84d" ,
    desc:"A shy student trying to reach Ohio teams up with a gun-toting tough guy, a pair of sisters and a celeb-obsessed kid to survive a zombie apocalypse.",
  },

  {id:15,
    name:"The Witcher",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABf9jB60-jujVgdXSP1D12FsA6t_MXZ1BjH9WlzR0gRRQvM5Whn5nytacnKyYSabCCEM9U0LdsiOROnFpJ22s66dhRbv1Dv3Tvjk.jpg?r=459" ,
    desc:"Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
  },

  {id:16,
    name:"La Casa De Papel",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABawM5S1NsS5JsK3Mc-UMQ3OSshxCavTkGwukP8wjl5WF0E0iplK25KYpEIhlojvWTs76n6Qk7n6I-DjoaFodEiRW9cxxqXssmNk.jpg?r=c9f" ,
    desc:"A criminal mastermind who goes by 'The Professor' plans the biggest heist in recorded history to print billions of euros in the Royal Mint of Spain.",
  },

  {id:17,
    name:"ragnarok",
   image:"https://occ-0-55-784.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABf90t6loHKXnfiw3lzC3sAEkHtz0OFcg56PPFuZBWhbpnGCIKOQcNExLu4F_v9BWqvwwNUNOy0S8AZG3Bf8BkwxaUOq7mMfMs7U.jpg?r=5fc" ,
    desc:"A small Norwegian town experiencing warm winters and violent downpours seems to be headed for another Ragnarok -- unless someone intervenes.",
  },

  
])



  return (
    <div className="App">
      <Navee   setmovies={setmovies}/>
      <Routes>
        <Route path="/" element={
          <>
          <Main1 />
          <h1 className='recom'>We think you'll love it…</h1>
          <Main2 movies={movies}/>
          <h1 className='recom'>Because you watched All of Us Are Dead</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>Great successes</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>Science fiction and the supernatural</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>You won't be bored.</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>TV series and films for young adults</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>Science fiction and fantasy series</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>Geeked: Sci-fi, fantasy, superheroes and more</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>Action series</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>The most sought-after</h1>
          <Main3 moviess={moviess}/>
          <h1 className='recom'>The most sought-after</h1>
          <Main3 moviess={moviess}/>
          </>
        } /> 
        <Route path="/trailer/:id" 
        element={<Trailer movies={movies} moviess={moviess} />} /> 
      </Routes>
    </div>
  );
}

export default App;
