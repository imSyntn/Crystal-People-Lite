INSERT INTO public.employees (name, email, department, role)
VALUES
  ('Admin Manager', 'manager@crystal.test', 'Management', 'manager'),

  ('Rahul Sharma', 'rahul@crystal.test', 'Engineering', 'employee'),
  ('Priya Das', 'priya@crystal.test', 'Engineering', 'employee'),
  ('Amit Roy', 'amit@crystal.test', 'Engineering', 'employee'),
  ('Sneha Gupta', 'sneha@crystal.test', 'Design', 'employee'),
  ('Arjun Mehta', 'arjun@crystal.test', 'Engineering', 'employee'),
  ('Ananya Sen', 'ananya@crystal.test', 'Human Resources', 'employee'),
  ('Rohan Kapoor', 'rohan@crystal.test', 'Marketing', 'employee'),
  ('Ishita Bose', 'ishita@crystal.test', 'Design', 'employee'),
  ('Karan Malhotra', 'karan@crystal.test', 'Sales', 'employee'),
  ('Neha Verma', 'neha@crystal.test', 'Human Resources', 'employee'),
  ('Aditya Nair', 'aditya@crystal.test', 'Engineering', 'employee'),
  ('Pooja Sharma', 'pooja@crystal.test', 'Marketing', 'employee'),
  ('Vikram Singh', 'vikram@crystal.test', 'Sales', 'employee'),
  ('Riya Chatterjee', 'riya@crystal.test', 'Design', 'employee'),
  ('Sourav Ghosh', 'sourav@crystal.test', 'Engineering', 'employee'),
  ('Meera Iyer', 'meera@crystal.test', 'Human Resources', 'employee'),
  ('Dev Patel', 'dev@crystal.test', 'Sales', 'employee'),
  ('Aarav Das', 'aarav@crystal.test', 'Engineering', 'employee'),
  ('Tanya Roy', 'tanya@crystal.test', 'Design', 'employee')

ON CONFLICT (email) DO NOTHING;