public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    return View();
}

public List<AppointmentData> GetScheduleData()
{
    int year = DateTime.Now.Year;
    List<AppointmentData> appData = new List<AppointmentData>();
    appData.Add(new AppointmentData
    { Id = 1, Subject = "Maintenance Window", StartTime = new DateTime(year, 1, 2, 8, 0, 0), EndTime = new DateTime(year, 1, 2, 12, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 2, Subject = "Training Day", StartTime = new DateTime(year, 1, 5, 9, 0, 0), EndTime = new DateTime(year, 1, 5, 17, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 3, Subject = "Overnight Deployment", StartTime = new DateTime(year, 1, 7, 18, 0, 0), EndTime = new DateTime(year, 1, 8, 6, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 4, Subject = "Company Holiday", StartTime = new DateTime(year, 1, 9, 0, 0, 0), EndTime = new DateTime(year, 1, 10, 0, 0, 0), IsAllDay = true });
    appData.Add(new AppointmentData
    { Id = 5, Subject = "Data Migration", StartTime = new DateTime(year, 1, 12, 6, 0, 0), EndTime = new DateTime(year, 1, 13, 12, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 6, Subject = "Conference", StartTime = new DateTime(year, 1, 14, 10, 0, 0), EndTime = new DateTime(year, 1, 16, 15, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 7, Subject = "Planning Session", StartTime = new DateTime(year, 1, 16, 9, 0, 0), EndTime = new DateTime(year, 1, 16, 21, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 8, Subject = "System Upgrade", StartTime = new DateTime(year, 1, 19, 8, 0, 0), EndTime = new DateTime(year, 1, 20, 22, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 9, Subject = "Department Meeting", StartTime = new DateTime(year, 1, 22, 9, 0, 0), EndTime = new DateTime(year, 1, 24, 9, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 10, Subject = "Product Demo", StartTime = new DateTime(year, 1, 25, 8, 0, 0), EndTime = new DateTime(year, 1, 25, 20, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 11, Subject = "Quarterly Review", StartTime = new DateTime(year, 1, 27, 8, 0, 0), EndTime = new DateTime(year, 1, 28, 22, 0, 0) });
    appData.Add(new AppointmentData
    { Id = 12, Subject = "Project Deadline", StartTime = new DateTime(year, 1, 29, 12, 0, 0), EndTime = new DateTime(year, 1, 31, 12, 0, 0) });
    return appData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public bool IsAllDay { get; set; }
}
