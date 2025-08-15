// components/Departments.jsx

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, BookOpen, BriefcaseIcon } from 'lucide-react';
import './Departments.css'; // Import external CSS

const departments = [
  // same departments data as before...
];

const Departments = () => {
  return (
    <div className="departments-container">
      <Navbar />
      <div className="content-wrapper">
        <PageHeader 
          title="Academic Departments" 
          description="Explore our diverse range of technical departments and specialized programs"
        />

        <div className="card-grid">
          {departments.map((dept, index) => (
            <Card key={index} className="department-card">
              <CardHeader>
                <CardTitle className="department-title">
                  <dept.icon className="icon" />
                  {dept.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="department-content">
                  <div className="department-info">
                    <div className="hod-info">
                      <Users className="icon-small" />
                      <span>Head of Department: {dept.hod}</span>
                    </div>
                    <p className="student-count">Current Students: {dept.students}</p>
                  </div>

                  <div>
                    <h4 className="section-title">Courses Offered:</h4>
                    <ul className="info-list">
                      {dept.courses.map((course, idx) => (
                        <li key={idx}>{course}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="section-title">Facilities:</h4>
                    <ul className="info-list">
                      {dept.facilities.map((facility, idx) => (
                        <li key={idx}>{facility}</li>
                      ))}
                    </ul>
                  </div>

                  <Button className="learn-more-btn" variant="outline">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Departments;
