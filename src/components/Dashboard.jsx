// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { getWeather } from '../features/weather/weatherSlice';
// import CityCard from './CityCard';
// import Search from './Search';
// import Settings from './Settings';

// const Dashboard = () => {
//   const dispatch = useDispatch();
//   const favorites = useSelector(state => state.favorites);
//   const weatherData = useSelector(state => state.weather.data);

//   useEffect(() => {
//     favorites.forEach(city => {
//       if (!weatherData[city] || Date.now() - weatherData[city].timestamp > 60000) {
//         dispatch(getWeather(city));
//       }
//     });
//   }, [favorites, dispatch, weatherData]);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
//           <h1 className="text-3xl font-bold text-gray-800">Weather Dashboard</h1>
//           <Settings />
//         </div>
//         <Search />
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
//           {favorites.map(city => (
//             <CityCard key={city} city={city} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getWeather } from '../features/weather/weatherSlice';
import CityCard from './CityCard';
import Search from './Search';
import Settings from './Settings';
import GoogleLogin from './GoogleLogin';
import { logout } from '../features/auth/authSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites);
  const weatherData = useSelector(state => state.weather.data);
  const user = useSelector(state => state.auth.user);

  // Polling every 60 seconds
  useEffect(() => {
    const fetchAll = () => {
      favorites.forEach(city => {
        if (!weatherData[city] || Date.now() - weatherData[city].timestamp > 60000) {
          dispatch(getWeather(city));
        }
      });
    };
    fetchAll(); // initial fetch
    const interval = setInterval(fetchAll, 60000);
    return () => clearInterval(interval);
  }, [favorites, dispatch, weatherData]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-800">Weather Dashboard</h1>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-gray-700">Welcome, {user.name}</span>
                <button
                  onClick={() => dispatch(logout())}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <GoogleLogin />
            )}
            <Settings />
          </div>
        </div>
        <Search />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {favorites.map(city => (
            <CityCard key={city} city={city} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;