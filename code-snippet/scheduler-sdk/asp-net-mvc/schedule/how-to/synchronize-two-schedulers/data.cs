public ActionResult Index()
{
    // Both Schedulers share the same resources and the same events list.
    ViewBag.datasource = GetPartnerEvents();
    ViewBag.SharedResources = GetSharedResources();
    ViewBag.Resources = new string[] { "Resources" };
    return View();
}

public List<AppointmentData> GetPartnerEvents()
{
    List<AppointmentData> partnerEvents = new List<AppointmentData>();
    partnerEvents.Add(new AppointmentData
    {
        Id = 1,
        Subject = "Event 1",
        StartTime = DateTime.Today.AddHours(10),
        EndTime = DateTime.Today.AddHours(12),
        ResourceId = 1
    });
    partnerEvents.Add(new AppointmentData
    {
        Id = 2,
        Subject = "Event 2",
        StartTime = DateTime.Today.AddHours(13),
        EndTime = DateTime.Today.AddHours(15),
        ResourceId = 2
    });
    return partnerEvents;
}

public List<SharedResource> GetSharedResources()
{
    List<SharedResource> sharedResources = new List<SharedResource>();
    sharedResources.Add(new SharedResource { Id = 1, Text = "Resource 1" });
    sharedResources.Add(new SharedResource { Id = 2, Text = "Resource 2" });
    return sharedResources;
}

public class AppointmentData
{
    public int Id { get; set; }
    public string Subject { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime EndTime { get; set; }
    public int ResourceId { get; set; }
}

public class SharedResource
{
    public int Id { get; set; }
    public string Text { get; set; }
}
