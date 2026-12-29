---
layout: home
title: Home
nav_order: 1
permalink: /:path/
seo:
  type: Course
  name: MECH230 Dynamics
---

# MECH 230: Dynamics, Spring 2027

Welcome to the course website for MECH 230 at the American University of Beirut.

[Syllabus]({{ site.baseurl }}/about/){: .btn } [Calendar]({{ site.baseurl }}/calendar/){: .btn } [Notes](https://mech230.github.io/notes/){: .btn } [Gradescope](https://www.gradescope.com/courses/1350939){: .btn }

# Staff: Sections 2 & 4 (for Mechanical Engineers)
{: #staff }

## Instructor

{% assign instructors = site.staffers | where: 'role', 'Instructor' %}
{% for staffer in instructors %}
{{ staffer }}
{% endfor %}

{% assign teaching_assistants = site.staffers | where: 'role', 'Teaching Assistant' %}
{% assign num_teaching_assistants = teaching_assistants | size %}
{% if num_teaching_assistants != 0 %}
## Teaching Assistants

{% for staffer in teaching_assistants %}
{{ staffer }}
{% endfor %}
{% endif %}

# Weekly Schedule: Sections 2 & 4
{: #weekly-schedule }

{% for schedule in site.schedules %}
{{ schedule }}
{% endfor %}

# Sections

| Section | Students | Lecture | Instructor | Exercise Session |
| -- | -- | -- | -- | -- |
| 1 | Industrial Engineering | MWF 9:00-9:50 AM | Jihad Kasamani | F 12:00-12:50 PM, with Jihad Kasamani |
| 2 | Mechanical Engineering | TR 9:30-10:45 AM, Masri M207 | Theresa Honein | T 2:00-2:50 PM, Masri M207, with Wafic Itani |
| 3 | Industrial Engineering | MWF 11:00-11:50 AM | Jihad Kasamani | M 12:00-12:50 PM, with Jihad Kasamani |
| 4 | Mechanical Engineering | TR 8:00-9:15 AM, Masri M207 | Theresa Honein | R 2:00-2:50 PM, Bechtel 209, with Karim Braidi |
| 5 | Industrial Engineering | MWF 10:00-10:50 AM | Jihad Kasamani | W 12:00-12:50 PM, with Jihad Kasamani |
| 6 | Mechanical Engineering | MW 12:30-1:45 PM | Hussein Hussein | M 2:00-2:50 PM |

# Exam Schedule

| Exam | Sections | Date | Location |
| -- | -- | -- | -- |
| Exam 1 | 1, 2, 3, 4, 5 | Saturday February 20, 8:00-9:30 AM | Nicely 500 & Nicely 325 |
| Exam 2 | 2, 4 | Saturday March 20, 8:00-10:00 AM | IOEC224A & IOEC210B |
| Exam 2 | 1, 3, 5 | Saturday April 10, 8:00-10:00 AM | Nicely 500 |
| Final Exam | 1, 2, 3, 4, 5 | TBD | TBD |

Section 6 has separate exams, organized by Professor Hussein Hussein.

# Previous Exams

| Semester | Exam 1 | Exam 2 | Final |
| -- | -- | -- | -- |
| Fall 2024 | [Exam](https://drive.google.com/file/d/1fpyogKU72hAk62joaXF57r_IyN-hvyrX/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1gEF7iLhqBAmBBbsNmlnsfmzRhn-U-z8h/view?usp=sharing) | [Exam](https://drive.google.com/file/d/1EsWH744Ea9hTqATIefX_iNISh8Yit5By/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1TkYUfnPO1sOTNMaOrFGUUBSUmpVRY5u6/view?usp=sharing) | [Exam](https://drive.google.com/file/d/1UM0d436fD1UeuP0GWjcqIyFP_Lrfrv2M/view?usp=share_link) · [Formula Sheet](https://drive.google.com/file/d/1SEIcqV9ZGopW-3rXGl6u-v4yAV9b6NoM/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1ULFXXRHoYjYegWJ-E-Ray_JmYSu70aNZ/view?usp=sharing) |
| Spring 2025 | [Exam](https://drive.google.com/file/d/1nYIM1DQM-xVw40f7MYHySVGbD_-mvGR7/view?usp=share_link) · [Solution](https://drive.google.com/file/d/1nZ_2hlN742mQefcQq80z4JaBwRkUrTUg/view?usp=share_link) | [Exam](https://drive.google.com/file/d/1PqB3AuPpe6iEz4S_hGeReKswznM3Oy4N/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1PoiuhSRDilY_wqvYx3Q5fC7DtcB-O3IU/view?usp=sharing) | [Exam](https://drive.google.com/file/d/1TcTW830VaSOpyTgutoI8S-agWErWplGE/view?usp=sharing) · [Formula Sheet](https://drive.google.com/file/d/1TGxehzRf-imvsRXlj2ulP5fpYmzAg1jC/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1THjl_kwMNHvcFt04QrGJM5DICYu9seGZ/view?usp=sharing) |
| Summer 2025 | [Exam](https://drive.google.com/file/d/1-qiPPB0-GBBf9tUoRn-x7F8f2A_U-i_l/view?usp=share_link) · [Solution](https://drive.google.com/file/d/1SqitIff1RgKL2iMsMwBRIKiIRKMLA4oQ/view?usp=sharing) | [Exam](https://drive.google.com/file/d/1PoptxxFkwPgxgti8o4a-GRid4FVxc99b/view?usp=share_link) · [Solution](https://drive.google.com/file/d/1qlH-nAS531cRvIq30yFaV9ifPYXjksqK/view?usp=sharing) | [Exam](https://drive.google.com/file/d/1rLc5TgOaapxruiA4Grw1LZYBdwnRvGk5/view?usp=share_link) · [Formula Sheet](https://drive.google.com/file/d/1rVxbOK87azp4vJbd0WjxjuIHGPr4xnII/view?usp=share_link) · [Solution](https://drive.google.com/file/d/1VRkHuMP18I4SRJzPotgux6TBsVPLI4GC/view?usp=sharing) |
| Fall 2025 | [Exam](https://drive.google.com/file/d/1nrPkYI2iM1mtgwJxyp7pV66qxYcd9MV_/view?usp=share_link) · [Solution](https://drive.google.com/file/d/1HpGTfD8QvgDmln2VKW7LqZqJMbCRcira/view?usp=share_link) | [Exam](https://drive.google.com/file/d/12MxcHv3Gwhap5vtBWeNPddgl7mroWAAx/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1a0GL6SPSgPAYbfz0NHYVZj8QCMXZBwYq/view?usp=sharing) | [Exam](https://drive.google.com/file/d/1lzWcsUxHGZTbVdaGmjV9nm8gS62GeNW9/view?usp=sharing) · [Formula Sheet](https://drive.google.com/file/d/11Snv69DQAaOyg1qar8aFNsRNqMIoEmEe/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1463SDyeWoAWt0Y1y0MKxdNaAytmW8vLm/view?usp=share_link) |
| Spring 2026 | [Exam](https://drive.google.com/file/d/1DUjaUj2AC5YKAWlkOtVotJmFWw-NvYDa/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1ZtAET8MZH3gT2Z-PPG0ipM8v-Qh5M4Hn/view?usp=sharing) | not given | [Exam](https://drive.google.com/file/d/1taMFvwGNIYtqS241aiKIDyl3Zii0mh6w/view?usp=sharing) · [Formula Sheet](https://drive.google.com/file/d/1f__W1Ej1BfsAYAc3yJHR8BD1tiZAOYGO/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1TJLdsf_Bqwc5KaZifnqr4_HiY-vmJDF9/view?usp=sharing) |
| Summer 2026 | [Exam](https://drive.google.com/file/d/190IE8Z9UcLHdcdzn6Kywyh_aj1V1dxQJ/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1q5xjwjdwid27B91VbHAGSXgJuRK5xHNw/view?usp=sharing) | [Exam](https://drive.google.com/file/d/1O7xkBKvsEvHhxMFSV3SdUBuD5mSkvduc/view?usp=sharing) · [Solution](https://drive.google.com/file/d/1bdIIvDAMHGwJLNE7fw5zqjpuMpQ8EQBM/view?usp=sharing) | [Exam](assets/exams/Su26_Final_questions.pdf) · [Formula Sheet](assets/exams/Su26_Final_formulas.pdf) · [Solution](assets/exams/Su26_Final_solutions.pdf) |
| Fall 2026 | [Exam](assets/exams/F26_Exam1_questions.pdf) · [Solution](assets/exams/F26_Exam1_solutions.pdf) | [Exam](assets/exams/F26_Exam2_questions.pdf) · [Solution](assets/exams/F26_Exam2_solutions.pdf) | [Exam](assets/exams/F26_Final_questions.pdf) · [Formula Sheet](assets/exams/F26_Final_formulas.pdf) · [Solution](assets/exams/F26_Final_solutions.pdf) |

# Contributors to website and content
Many thanks to (in no particular order)
- Charbel Ziade (AUB, graduate)
- Ekaterina Aleksandrovna Antimirova (UC Berkeley)
- Wafic Itani (AUB, undergraduate)
- Dr. Joseph Bakarji