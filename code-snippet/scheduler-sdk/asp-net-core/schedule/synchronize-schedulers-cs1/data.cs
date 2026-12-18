public ActionResult Index()
{
    ViewBag.Groups = new string[] { "Resources" };
    ViewBag.Resources = GetResources();
    ViewBag.datasource = GetScheduleData();
    return View();
}

public List<ResourceData> GetResources()
{
    List<ResourceData> resourceData = new List<ResourceData>();
    resourceData.Add(new ResourceData { Id = 1, Text = "Resource 1" });
    resourceData.Add(new ResourceData { Id = 2, Text = "Resource 2" });
    return resourceData;
}

public List<AppointmentData> GetScheduleData()
{
    List<AppointmentData> appData = new List<AppointmentData>();
    appData.Add(new AppointmentData
    {
        Id = 1,
        Subject = "Event 1",
        StartTime = new DateTime(DateTime.Today.Year, DateTime.Today.Month, DateTime.Today.Day, 10, 0, 0),
        EndTime = new DateTime(DateTime.Today.Year, DateTime.Today.Month, DateTime.Today.Day, 12, 0, 0),
        ResourceId = 1
    });
    appData.Add(new AppointmentData
    {
        Id = 2,
        Subject = "Event 2",
        StartTime = new DateTime(DateTime.Today.Year, DateTime.Today.Month, DateTime.Today.Day, 13, 0, 0),
        EndTime = new DateTime(DateTime.Today.Year, DateTime.Today.Month, DateTime.Today.Day, 15, 0, 0),
        ResourceId = 2
    });
    return appData;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public int ResourceId { get; set; }
}

public class ResourceData
{
    public int Id { get; set; }
    public string Text { get; set; }
}
