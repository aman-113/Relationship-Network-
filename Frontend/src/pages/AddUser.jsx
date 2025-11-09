import { useLocation } from 'react-router-dom';
import UserForm from '../components/UserForm';

const AddUser = () => {
  const location = useLocation();
  const user = location.state?.user || null;

  return <UserForm user={user} />;
};

export default AddUser;

