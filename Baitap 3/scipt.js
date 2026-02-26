const nameCourseInput = document.querySelector("#name-course");
const btnInputCourse = document.querySelector("#changeColorBtn");
const courseList = document.querySelector("#course-list");

btnInputCourse.addEventListener("click", () => {
    const courseInput = nameCourseInput.value.trim();

    if (courseInput === "") {
        alert("Tên môn học không được để trống!");
    } else {
        const newCourse = document.createElement("li");
        newCourse.innerText = courseInput;
        courseList.appendChild(newCourse);
        nameCourseInput.value = "";
    }
});