
package com.mallareddy.university.service;

import org.springframework.stereotype.Service;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class CourseService {

    private static final Map<String, Map<String, List<String>>> courseData = new LinkedHashMap<>();

    static {
        // --- IT Data ---
        Map<String, List<String>> itCourses = new LinkedHashMap<>();
        itCourses.put("I Year B.Tech - I Semester", Arrays.asList("English", "Mathematics - I", "Basic Electrical and Electronics Engineering", "Programming for Problem Solving", "Financial Institutions, Markets and Services", "English Language Communication Skills Lab", "Basic Electrical and Electronics Engineering Lab", "Programming for Problem Solving Lab", "Foreign Language - French"));
        itCourses.put("I Year B.Tech - II Semester", Arrays.asList("Mathematics - II", "Applied Physics", "Computer Aided Engineering Graphics", "Python Programming", "Data Visualization", "Applied Physics Lab", "Python Programming Lab", "Engineering and IT Workshop", "Human Values and Professional Ethics"));
        itCourses.put("II Year B.Tech - I Semester", Arrays.asList("Discrete Mathematics", "Database Management Systems", "Data Structures using Python", "Operating Systems", "Web Design and Development", "Financial Accounting & Management", "Database Management Systems Lab", "Data Structures using Python Lab", "Environmental Science"));
        itCourses.put("II Year B.Tech - II Semester", Arrays.asList("Probability & Statistics", "LINUX Programming", "Computer Networks", "Java Programming", "PE-1: Principles of Programming Language / Distributed Databases / Software Testing Methodologies / Scripting Languages", "OE-1: Strategic Management / Disaster Management / Design Thinking", "LINUX Programming Lab", "Java Programming Lab", "Technical Communication & Soft Skills", "Application Development - Python Explore"));
        itCourses.put("III Year B.Tech - I Semester", Arrays.asList("Object Oriented Software Engineering", "MERN Stack Web Development", "Cloud Computing & Services", "PE-2: Computer Graphics / Distributed Operating Systems / Real Time Operating System / Information Retrieval Systems", "PE-3: Embedded Systems / High Performance Computing / Object Oriented Analysis and Design / Soft Computing", "Cloud Computing & Services Lab", "MERN Stack Web Development Lab", "Application Development - Cloud Explore"));
        itCourses.put("III Year B.Tech - II Semester", Arrays.asList("Advanced Java Programming", "IOT and its Applications", "PE-4: Principles of Programming Language / Distributed Databases / Software Testing Methodologies / Scripting Languages", "PE-5: Machine Learning for Data Science / Data Modeling Techniques / Data Analytics with Python / Data Science using R", "OE-2", "Advanced Java Programming Lab", "Internet of Things Lab", "Application Development - Java Explore"));
        itCourses.put("IV Year B.Tech - I Semester", Arrays.asList("Big Data Analytics & Applications", "Software Quality and Testing", "PE-6: Open Source Technologies / Mobile Computing / Data Warehousing / Socket Programming", "PE-7: Digital Forensic and Investigation / Blockchain and Crypto Currency Technology / Cryptography and Network Security / Information Security", "OE-3: Constitution of India / Public Policy and Governance / Image Processing", "Big Data Analytics Lab", "Software Quality and Testing Lab", "Application Development-Data Analytics Explore"));
        itCourses.put("IV Year B.Tech - II Semester", Arrays.asList("Start-ups, Innovation & Entrepreneurship", "Software Project Management", "E-COMMERCE", "Project Development & Thesis"));
        courseData.put("IT", itCourses);

        // --- IoT Data ---
        Map<String, List<String>> iotCourses = new LinkedHashMap<>();
        iotCourses.put("I Year B.Tech - I Semester", Arrays.asList("English", "Mathematics - I", "Basic Electrical and Electronics Engineering", "Financial Institutions, Markets and Services", "Programming for Problem Solving", "Foreign Language - French", "English Language Communication Skills Lab", "Basic Electrical and Electronics Engineering Lab", "Programming for Problem Solving Lab"));
        iotCourses.put("I Year B.Tech - II Semester", Arrays.asList("Data Visualization", "Mathematics - II", "Applied Physics", "Computer Aided Engineering Graphics", "Python Programming", "Applied Physics Lab", "Python Programming Lab", "Engineering and IT Workshop", "Human Values and Professional Ethics"));
        iotCourses.put("II Year B.Tech - I Semester", Arrays.asList("Discrete Mathematics", "Database Management Systems", "Data Structures Using Python", "Computer Organization and Architecture", "Micro Processor and Micro Controller", "PE-I: Fundamentals / System Programming / Computer Graphics / Web Design and Development", "Database Management Systems Lab", "Data Structures Using Python Lab", "Micro Processor and Micro Controller Lab", "Environmental Science"));
        iotCourses.put("II Year B.Tech - II Semester", Arrays.asList("Probability & Statistics", "Java Programming", "Financial Accounting & Management", "Operating Systems", "IoT Sensors and Devices", "PE-II: Object Oriented Software Engineering / Computer Networks / Linux Programming", "Java Programming Lab", "IoT Sensors and Devices Lab", "TCCS Lab", "Application Development - Python Explore"));
        iotCourses.put("III Year B.Tech - I Semester", Arrays.asList("Artificial Intelligence and Machine Learning", "Compiler Design", "IoT Programming", "PE-III: Principles of Programming / Object Oriented Software Engineering / etc.", "PE-IV: IoT using Arduino / Industrial IoT / etc.", "OE-I: Intellectual Property Rights / Constitution of India / etc.", "Artificial Intelligence and Machine Learning Lab", "IoT Programming Lab", "Application Development - Machine Learning Explore"));
        iotCourses.put("III Year B.Tech - II Semester", Arrays.asList("IoT Communication Protocols", "MERN Stack Web Development", "PE-V: Fog and Edge Computing / IoT Device Programming / etc.", "PE-VI: IoT and Cyber Security / Data Privacy and Regulations / etc.", "OE-II: Public Policy and Governance / Disaster Management / etc.", "MERN Stack Web Development Lab", "IoT Communication Protocols Lab", "Distributed IoT Systems Lab", "Application Development - Web Design Explore with Security"));
        iotCourses.put("IV Year B.Tech - I Semester", Arrays.asList("Design of Smart Cities", "Mobile Application Development for IoT", "PE-VII: IoT Cloud Processing and Data Analytics / IoT Automation and Robotics / etc.", "PE-VIII: Big Data and Analytics / Natural Language Processing / etc.", "IoT Cloud Processing and Data Analytics Lab", "Mobile Application Development for IoT Lab", "Application Development - Data Analytics Explore"));
        iotCourses.put("IV Year B.Tech - II Semester", Arrays.asList("Privacy & Security in IoT", "Software Project Management", "Start-up, Innovation & Entrepreneurship", "Project Development and Thesis"));
        courseData.put("IOT", iotCourses);

        // --- CS (Cyber Security) Data ---
        Map<String, List<String>> csCourses = new LinkedHashMap<>();
        csCourses.put("I Year B.Tech - I Semester", Arrays.asList("English", "Mathematics - I", "Applied Physics", "Programming for Problem Solving", "Computer Aided Engineering Graphics", "Engineering and IT Workshop", "Applied Physics Lab", "Programming for Problem Solving Lab", "Human Values and Professional Ethics"));
        csCourses.put("I Year B.Tech - II Semester", Arrays.asList("Mathematics - II", "Basic Electrical and Electronics Engineering", "Design Thinking", "Python Programming & Data Structures", "Financial Institutions, Markets and Services", "Basic Electrical and Electronics Engineering Lab", "Python Programming & Data Structures Lab", "English Language Communication Skills Lab", "Foreign Language - French"));
        // ... Add all other CS semesters here
        courseData.put("CS", csCourses);

        // --- DS (Data Science) Data ---
        Map<String, List<String>> dsCourses = new LinkedHashMap<>();
        dsCourses.put("I Year B.Tech - I Semester", Arrays.asList("English", "Mathematics - I", "Applied Physics", "Programming for Problem Solving", "Computer Aided Engineering Graphics", "Engineering and IT Workshop", "Programming for Problem Solving Lab", "Applied Physics Lab", "Human Values and Professional Ethics"));
        dsCourses.put("I Year B.Tech - II Semester", Arrays.asList("Basic Electrical and Electronics Engineering", "Mathematics - II", "Python Programming", "Financial Institutions, Markets and Services", "Data Visualization", "Basic Electrical and Electronics Engineering Lab", "Python Programming Lab", "English Language Communication Skills Lab", "Foreign Language - French"));
        // ... Add all other DS semesters here
        courseData.put("DS", dsCourses);

        // --- CSE Data ---
        Map<String, List<String>> cseCourses = new LinkedHashMap<>();
        cseCourses.put("I Year B. Tech - I Semester", Arrays.asList("English", "Mathematics - I", "Applied Physics", "Programming for Problem Solving", "Computer Aided Engineering Graphics", "Engineering and IT Workshop", "Applied Physics Lab", "Programming for Problem Solving Lab", "Human Values and Professional Ethics"));
        cseCourses.put("I Year B. Tech - II Semester", Arrays.asList("Mathematics - II", "Basic Electrical and Electronics Engineering", "Python Programming", "Data Visualization", "Financial Institutions, Markets and Services", "Basic Electrical and Electronics Engineering Lab", "Python Programming Lab", "English Language Communication Skills Lab", "Foreign Language - French"));
        cseCourses.put("II Year B. Tech - I Semester", Arrays.asList("Discrete Mathematics", "Database Management Systems", "Data Structures using Python", "Operating System", "Web Design & Development", "Database Management Systems Lab", "Data Structures using Python Lab", "Web Design & Development lab", "Environmental Science"));
        cseCourses.put("II Year B. Tech - II Semester", Arrays.asList("Probability & Statistics", "Java Programming", "Financial Accounting & Management", "Design and Analysis of Algorithms", "MEAN Stack Web Development", "Software Engineering (PE-1)", "Java Programming Lab", "MEAN Stack Web Development Lab", "Technical Communication & Soft Skills Lab", "Application Development - Web Explore"));
        cseCourses.put("III Year B. Tech - I Semester", Arrays.asList("Computer Networks", "Cloud Computing and Services", "Compiler Design", "Machine Learning for Data Science (PE-2)", "Object Oriented Software Engineering (PE-3)", "Public Policy and Governance (OE-1)", "Cloud Computing and Services Lab", "Machine Learning for Data Science Lab", "Application Development - Machine Learning Explore"));
        cseCourses.put("III Year B. Tech - II Semester", Arrays.asList("Data Analytics with Python", "Mobile Application Development", "Cryptography and Network Security (PE-4)", "Embedded Systems (PE-5)", "Bioinformatics (OE-2)", "Data Analytics with Python Lab", "Mobile Application Development Lab", "Cryptography & Network Security Lab", "Application Development - AnalyticsExplore"));
        cseCourses.put("IV Year B. Tech - I Semester", Arrays.asList("Big Data Analytics and Applications", "Deep Learning and Applications", "Software Project Management (PE-6)", "Internet of Things and Applications (PE-7)", "Big Data Analytics Lab", "Internet Of Things Lab", "Application Development - Deep Learning Explore"));
        cseCourses.put("IV Year B. Tech - II Semester", Arrays.asList("Design Thinking", "E-Commerce", "Start-up, Innovation & Entrepreneurship", "Project Development and Thesis"));
        courseData.put("CSE", cseCourses);

        // --- AIML Data ---
        Map<String, List<String>> aimlCourses = new LinkedHashMap<>();
        aimlCourses.put("I Year B. Tech - I Semester", Arrays.asList("English", "Mathematics - I", "Applied Physics", "Programming for Problem Solving", "Computer Aided Engineering Graphics", "Engineering and IT Workshop", "Applied Physics Lab", "Programming for Problem Solving Lab", "Human Values and Professional Ethics"));
        aimlCourses.put("I Year B. Tech - II Semester", Arrays.asList("Mathematics - II", "Basic Electrical and Electronics Engineering", "Python Programming", "Data Visualization", "Financial Institutions, Markets and Services", "Basic Electrical and Electronics Engineering Lab", "Python Programming Lab", "English Language Communication Skills Lab", "Foreign Language - French"));
        aimlCourses.put("II Year B. Tech - I Semester", Arrays.asList("Discrete Mathematics", "Database Management Systems", "Data Structures using Python", "Operating System", "Web Design & Development", "Database Management Systems Lab", "Data Structures using Python Lab", "Web Design & Development lab", "Environmental Science"));
        aimlCourses.put("II Year B. Tech - II Semester", Arrays.asList("Probability & Statistics", "Java Programming", "Financial Accounting & Management", "Design and Analysis of Algorithms", "MEAN Stack Web Development", "Software Engineering (PE-1)", "Java Programming Lab", "MEAN Stack Web Development Lab", "Technical Communication & Soft Skills Lab", "Application Development - Web Explore"));
        aimlCourses.put("III Year B. Tech - I Semester", Arrays.asList("Computer Networks", "Cloud Computing and Services", "Compiler Design", "Machine Learning for Data Science (PE-2)", "Object Oriented Software Engineering (PE-3)", "Public Policy and Governance (OE-1)", "Cloud Computing and Services Lab", "Machine Learning for Data Science Lab", "Application Development - Machine Learning Explore"));
        aimlCourses.put("III Year B. Tech - II Semester", Arrays.asList("Data Analytics with Python", "Mobile Application Development", "Cryptography and Network Security (PE-4)", "Embedded Systems (PE-5)", "Bioinformatics (OE-2)", "Data Analytics with Python Lab", "Mobile Application Development Lab", "Cryptography & Network Security Lab", "Application Development - AnalyticsExplore"));
        aimlCourses.put("IV Year B. Tech - I Semester", Arrays.asList("Big Data Analytics and Applications", "Deep Learning and Applications", "Software Project Management (PE-6)", "Internet of Things and Applications (PE-7)", "Big Data Analytics Lab", "Internet Of Things Lab", "Application Development - Deep Learning Explore"));
        aimlCourses.put("IV Year B. Tech - II Semester", Arrays.asList("Design Thinking", "E-Commerce", "Start-up, Innovation & Entrepreneurship", "Project Development and Thesis"));
        courseData.put("AIML", aimlCourses);
    }

    public Map<String, List<String>> getCoursesByDepartment(String department) {
        return courseData.getOrDefault(department.toUpperCase(), new LinkedHashMap<>());
    }
}

