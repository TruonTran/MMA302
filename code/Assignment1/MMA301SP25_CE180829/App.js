import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import TaskListScreen from './screens/TaskListScreen';
import CompletedTasksScreen from './screens/CompletedTasksScreen';
import AddTaskScreen from './screens/AddTaskScreen';
import EditTaskScreen from './screens/EditTaskScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
// Tạo một Stack Navigator để quản lý các màn hình liên quan đến danh sách task, bao gồm màn hình hiển thị danh sách task
function TaskStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tasks" component={TaskListScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
      <Stack.Screen name="EditTask" component={EditTaskScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    // Sử dụng NavigationContainer để quản lý điều hướng trong ứng dụng, bên trong đó là một Tab Navigator để chuyển đổi giữa hai màn hình chính: TaskList và CompletedTasks, mỗi tab sẽ hiển thị một icon khác nhau dựa trên tên của route
    <NavigationContainer>
      <Tab.Navigator screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          // Xác định icon dựa trên tên của route, nếu route là "TaskList" thì sử dụng icon "list", nếu route là "Task Management" thì sử dụng icon "checkmark-done"
          let icon = route.name === 'TaskList' ? 'list' : 'checkmark-done';
          return <Ionicons name={icon} size={size} color={color} />;
        }
      })}>
        <Tab.Screen name="TaskList" component={TaskStack} />
        <Tab.Screen name="Task Management" component={CompletedTasksScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
