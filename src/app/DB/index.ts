import config from '../config';
import { ACCESS_ROLE } from '../modules/user/user.constant';
import { User } from '../modules/user/user.model';

const superUser = {
  name: {
    firstName: 'supper',
    middleName: '',
    lastName: 'admin',
  },
  email: config.super_admin_email,
  password: config.super_admin_pass,
  gender: 'male',
  role: ACCESS_ROLE.superAdmin,
  status: 'in-progress',
  isDeleted: false,
  needsPasswordChange: false,
  phone: '012345678900',
  address: {
    presentAddress: 'Dhaka,Bangladesh',
    permanentAddress: 'Dhaka,Bangladesh',
  },
  image: 'https://example.com/images/superadmin.jpg',
};

const seedSuperAdmin = async () => {
  const isSuperAdminExist = await User.findOne({
    role: ACCESS_ROLE.superAdmin,
  });
  if (!isSuperAdminExist) {
    await User.create(superUser);
  }
};

export default seedSuperAdmin;
