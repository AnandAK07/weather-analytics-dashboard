import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleUnit } from '../features/settings/settingsSlice';

const Settings = () => {
  const dispatch = useDispatch();
  const unit = useSelector(state => state.settings.unit);

  return (
    <button
      onClick={() => dispatch(toggleUnit())}
      className="px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow text-gray-700 font-medium"
    >
      Switch to {unit === 'celsius' ? '°F' : '°C'}
    </button>
  );
};

export default Settings;