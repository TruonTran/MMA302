// // import React, { useReducer } from 'react';
// // import { View, FlatList, Text, Button } from 'react-native';
// // import TaskInput from './components/TaskInput';
// // import { taskReducer, initialState } from './reducers/taskReducer';
// // export default function App() {
// //   const [tasks, dispatch] = useReducer(taskReducer, initialState);
// //   return (
// //     <View style={{ padding: 20 }}>
// //       <TaskInput onAdd={(text) => dispatch({ type: 'ADD', payload: text })}
// //       />
// //       <FlatList
// //         data={tasks}
// //         renderItem={({ item }) => (
// //           <View>
// //             <Text style={{
// //               textDecorationLine: item.done ? 'line-through' :
// //                 'none'
// //             }}>{item.text}</Text>
// //             <Button title="Done" onPress={() => dispatch({
// //               type: 'TOGGLE',
// //               payload: item.id
// //             })} />
// //             <Button title="Delete" onPress={() => dispatch({
// //               type: 'DELETE',
// //               payload: item.id
// //             })} />
// //           </View>
// //         )}
// //         keyExtractor={item => item.id.toString()}
// //       />
// //     </View>
// //   );
// // }

import React, { useReducer, useContext } from 'react';
import { View, FlatList, StyleSheet, Button } from 'react-native';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';
import { taskReducer, initialState } from './reducers/taskReducer';
import { ThemeContext } from './ThemeContext';
export default function App() {
  const [tasks, dispatch] = useReducer(taskReducer, initialState);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  return (
    <View style={[styles.container, isDark && styles.darkContainer]}>
      <Button title="Toggle Theme" onPress={toggleTheme} />
      <TaskInput onAdd={(text) => dispatch({ type: 'ADD', payload: text })} />
      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskItem
            item={item}
            onToggle={(id) => dispatch({ type: 'TOGGLE', payload: id })}
            onDelete={(id) => dispatch({ type: 'DELETE', payload: id })}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#fff'
  },
  darkContainer: {
    backgroundColor: '#222'
  }
});

// import React from 'react';
// import { View, FlatList, Button, StyleSheet } from 'react-native';
// import TaskInput from './components/TaskInput';
// import TaskItem from './components/TaskItem';
// import { Provider, useDispatch, useSelector } from 'react-redux';
// import { store } from './store/store';
// import { add, toggle, remove } from './store/taskSlice';
// function AppRedux() {
//   const tasks = useSelector(state => state.tasks);
//   const dispatch = useDispatch();
//   return (
//     <View style={styles.container}>
//       <TaskInput onAdd={(text) => dispatch(add(text))} />
//       <FlatList
//         data={tasks}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <TaskItem
//             item={item}
//             onToggle={(id) => dispatch(toggle(id))}
//             onDelete={(id) => dispatch(remove(id))}
//           />
//         )}
//       />
//     </View>
//   );
// }
// export default function App() {
//   return (
//     <Provider store={store}>
//       <AppRedux />
//     </Provider>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     flex: 1
//   }
// });
