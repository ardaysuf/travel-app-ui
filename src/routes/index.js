import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import TabRoutes from './TabRoutes';

const App = () => {
  return (
    <NavigationContainer>
      <TabRoutes />
    </NavigationContainer>
  );
};

export default App;
