// hooks
import useAuth from '../hooks/useAuth';
// utils
import createAvatar from '../utils/createAvatar';
//
import Avatar from './Avatar';

// ----------------------------------------------------------------------

export default function MyAvatar({ ...other }) {
  const { wallet } = useAuth();

  return (
    <Avatar
      src={wallet?.identity?.avatar}
      alt={wallet?.identity?.email}
      // color={user?.photoURL ? 'default' : createAvatar(user?.displayName).color}
      color={createAvatar(wallet?.identity?.email).color}
      {...other}
    />
  );
}
