import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Play from './Pages/Authenticated/Play'
import Header from './Components/PageEstructure/Header/Header'
import Menu from './Components/PageEstructure/menu/Menu'
import SongManagement from './Pages/Admin/SongManagement'
import PlaylistManagement from './Pages/Admin/PlaylistManagement'
import ArtistManagement from './Pages/Admin/ArtistManagement'
import UserManagement from './Pages/Admin/UserManagement'
import HistoryManagement from './Pages/Admin/HistoryManagement'
import Admin from './Pages/Admin/Admin'
import AuthenticatedUser from './Pages/Authenticated/AuthenticatedUser'
import UserHistory from './Pages/Authenticated/UserHistory'
import UserPlaylists from './Pages/Authenticated/UserPlaylists'
import AddTrackToPlaylist from './Pages/Authenticated/AddTrackToPlaylist'

// PUNT DE REFLEXIÓ

function App() {
  return (
    <BrowserRouter>
      <Header title="Spotify" user={'Bernat'} />
      <Menu />
      <Routes>
        <Route path="/AuthenticatedUser" element={<AuthenticatedUser />}>
          <Route path="Play" element={<Play />}></Route>
          <Route path="AddToPlaylist/:trackId" element={<AddTrackToPlaylist />}></Route>
          <Route path="History" element={<UserHistory />}></Route>
          <Route path="Playlist" element={<UserPlaylists />}></Route>
        </Route>
        <Route path="/Admin" element={<Admin />}>
          <Route path="SongManagement" element={<SongManagement />}></Route>
          <Route path="PlaylistManagement" element={<PlaylistManagement />}></Route>
          <Route path="ArtistManagement" element={<ArtistManagement />}></Route>
          <Route path="UserManagement" element={<UserManagement />}></Route>
          <Route path="HistoryManagement" element={<HistoryManagement />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )

}

export default App