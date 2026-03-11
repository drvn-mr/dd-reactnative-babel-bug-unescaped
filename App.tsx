/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import 'react-native-gesture-handler';
require('react-native-ui-lib/config').setConfig({ appScheme: 'default' });

import React from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  useColorScheme,
} from 'react-native';

import { View } from 'react-native-ui-lib';

import {
  Colors,
  Header,
} from 'react-native/Libraries/NewAppScreen';
import { CoreConfigurationOptions, DatadogProvider, DatadogProviderConfiguration, RumConfiguration } from '@datadog/mobile-react-native';

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

  const applicationId = '...';
  const clientToken = '...';
  const environment = 'development';

  const rumConfiguration = new RumConfiguration(
    applicationId,
    true, // track user interactions (such as a tap on buttons).
    true, // track XHR resources
    true,  // track errors
  );

  const coreConfigurationOptions: CoreConfigurationOptions = {
    service: 'example',
    site: 'US1',
    rumConfiguration,
    logsConfiguration: {}, // Enable Logs
    traceConfiguration: {} // Enable Trace
  };

  const providerConfiguration = new DatadogProviderConfiguration(
    clientToken,
    environment,
    undefined, // tracking consent, defaults to granted
    coreConfigurationOptions,
  );

  return (
    <DatadogProvider configuration={providerConfiguration}>
      <SafeAreaView style={backgroundStyle}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={backgroundStyle.backgroundColor}
        />
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={backgroundStyle}>
          <Header />

        <Pressable
          onPress={e => e.stopPropagation()}
        >
          <View centerH style={{ width: 400 }}
            bg-$backgroundDefault>
            <Text>{ 'test view text' }</Text>
          </View>
        </Pressable>
        </ScrollView>
      </SafeAreaView>
    </DatadogProvider>
  );
}

export default App;
