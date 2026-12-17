public ActionResult Index()
{
    ViewBag.datasource = GetScheduleData();
    return View();
}

// Events are generated from the current date so the sample always shows fresh data.
public DateTime At(int dayOffset, int hour, int minute = 0)
{
    DateTime weekStart = DateTime.Today.AddDays(-(int)DateTime.Today.DayOfWeek);
    return weekStart.AddDays(dayOffset).AddHours(hour).AddMinutes(minute);
}

public List<AppointmentData> GetScheduleData()
{
    List<AppointmentData> appData = new List<AppointmentData>();
    appData.Add(new AppointmentData
    { Id = 1, Subject = "Project planning", StartTime = At(1, 9), EndTime = At(1, 11) });
    appData.Add(new AppointmentData
    { Id = 2, Subject = "Daily stand-up", StartTime = At(1, 10), EndTime = At(1, 10, 30) });
    appData.Add(new AppointmentData
    { Id = 3, Subject = "Review meeting", StartTime = At(2, 13), EndTime = At(2, 14, 30) });
    appData.Add(new AppointmentData
    { Id = 4, Subject = "Release preparation", StartTime = At(3, 10), EndTime = At(3, 12) });
    appData.Add(new AppointmentData
    { Id = 5, Subject = "Customer demo", StartTime = At(4, 15), EndTime = At(4, 16) });
    return appData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
}
