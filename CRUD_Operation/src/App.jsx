import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const employee_data = [
    { id: 1, firstName: "janvi", lastName: "desai", salary: 1000, age: 60 },
    { id: 2, firstName: "manasvi", lastName: "jethavat", salary: 2000, age: 20 },
    { id: 3, firstName: "meet", lastName: "patel", salary: 4000, age: 25 }
  ];

  const [data, setdata] = useState([]);
  const [update, setupdate] = useState(false);
  const [id, setid] = useState();
  const [fname, setfname] = useState('');
  const [lname, setlname] = useState('');
  const [salary, setsalary] = useState('');
  const [age, setage] = useState('');

  useEffect(() => {
    const storedData = localStorage.getItem("employeeData");
    if (storedData) {
      setdata(JSON.parse(storedData));
    } else {
      setdata(employee_data);
      localStorage.setItem("employeeData", JSON.stringify(employee_data));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("employeeData", JSON.stringify(data));
  }, [data]);

  const handleEdit = (id) => {
    const selected = data.find(item => item.id === id);
    if (selected) {
      setupdate(true);
      setid(id);
      setfname(selected.firstName);
      setlname(selected.lastName);
      setsalary(selected.salary);
      setage(selected.age);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this data?")) {
      const new_arr = data.filter(item => item.id !== id);
      setdata(new_arr);
      handleClear();
    }
  };

  const handleClear = () => {
    setfname('');
    setlname('');
    setsalary('');
    setage('');
    setupdate(false);
  };

  const handleUpdate = () => {
    if (!fname || !lname || !salary || !age) {
      alert("All fields are required.");
      return;
    }

    const new_arr = [...data];
    const index = new_arr.findIndex(item => item.id === id);

    if (index !== -1) {
      new_arr[index] = {
        ...new_arr[index],
        firstName: fname,
        lastName: lname,
        salary: Number(salary),
        age: Number(age)
      };

      setdata(new_arr);
      handleClear();
    }
  };

  const handleAdd = () => {
    if (!fname || !lname || !salary || !age) {
      alert("All fields are required.");
      return;
    }

    const new_arr = [...data];
    const newobj = {
      id: Math.max(...new_arr.map(item => item.id), 0) + 1,
      firstName: fname,
      lastName: lname,
      salary: Number(salary),
      age: Number(age)
    };

    new_arr.push(newobj);
    setdata(new_arr);
    handleClear();
  };

  return (
    <div className="container py-5" style={{ backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
      <h2 className="text-center fw-bold mb-5" style={{ color: '#4F46E5' }}>Employee Management</h2>

      {/* Form Section */}
      <div className="card p-4 border-0 shadow-sm mb-5" style={{ backgroundColor: '#E0E7FF', borderRadius: '16px' }}>
        <h5 className="mb-4 text-secondary">{update ? "Update Employee" : "Add New Employee"}</h5>
        <div className="row g-3">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control form-control-lg rounded-pill border-0 shadow-sm"
              style={{ backgroundColor: '#F9FAFB' }}
              placeholder="First Name"
              value={fname}
              onChange={(e) => setfname(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              className="form-control form-control-lg rounded-pill border-0 shadow-sm"
              style={{ backgroundColor: '#F9FAFB' }}
              placeholder="Last Name"
              value={lname}
              onChange={(e) => setlname(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control form-control-lg rounded-pill border-0 shadow-sm"
              style={{ backgroundColor: '#F9FAFB' }}
              placeholder="Salary"
              value={salary}
              onChange={(e) => setsalary(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <input
              type="number"
              className="form-control form-control-lg rounded-pill border-0 shadow-sm"
              style={{ backgroundColor: '#F9FAFB' }}
              placeholder="Age"
              value={age}
              onChange={(e) => setage(e.target.value)}
            />
          </div>
          <div className="col-md-2 d-flex gap-2">
            <button
              className="btn w-100 rounded-pill shadow-sm"
              style={{
                backgroundColor: update ? '#7C3AED' : '#14B8A6',
                color: '#fff'
              }}
              onClick={update ? handleUpdate : handleAdd}
            >
              {update ? 'Update' : 'Add'}
            </button>
            <button
              className="btn w-100 rounded-pill"
              style={{ backgroundColor: '#64748B', color: '#fff', border: 'none' }}
              onClick={handleClear}
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Employee Cards */}
      <div className="row g-4">
        {
          data.length > 0 ? (
            data.map((item) => (
              <div className="col-md-4" key={item.id}>
                <div className="card h-100 shadow-sm border-0" style={{ backgroundColor: '#F9FAFB', borderRadius: '16px' }}>
                  <div className="card-body">
                    <h5 className="mb-2 fw-semibold text-capitalize" style={{ color: '#2E2E2E' }}>{item.firstName} {item.lastName}</h5>
                    <p className="mb-1 text-muted">Salary: ₹{item.salary}</p>
                    <p className="text-muted">Age: {item.age}</p>
                  </div>
                  <div className="card-footer bg-transparent border-0 d-flex justify-content-end gap-2 pb-3 pe-3">
                    <button
                      className="btn btn-sm rounded-pill"
                      style={{ backgroundColor: '#F59E0B', color: '#fff', border: 'none' }}
                      onClick={() => handleEdit(item.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm rounded-pill"
                      style={{ backgroundColor: '#EF4444', color: '#fff', border: 'none' }}
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-muted fs-5">No employee data found.</div>
          )
        }
      </div>
    </div>
  );
}

export default App;
