"use server";

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:5000/api";

export async function getAllEvents(filters = {}) {
  try {
    const queryParams = new URLSearchParams();

    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        queryParams.append(key, filters[key]);
      }
    });

    const response = await fetch(`${API_BASE_URL}/events?${queryParams}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch events");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching events:", error);
    return {
      success: false,
      error: error.message,
      message: "Failed to fetch events",
    };
  }
}

export async function getEventById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/events/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch event");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching event:", error);
    return {
      success: false,
      error: error.message,
      message: "Failed to fetch event",
    };
  }
}

export async function createEvent(eventData, vendorId) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/events?vendor_id=${vendorId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to create event");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error creating event:", error);
    return {
      success: false,
      error: error.message,
      message: "Failed to create event",
    };
  }
}

export async function updateEvent(id, eventData, vendorId) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/events/${id}?vendor_id=${vendorId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(eventData),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update event");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error updating event:", error);
    return {
      success: false,
      error: error.message,
      message: "Failed to update event",
    };
  }
}

export async function deleteEvent(id, vendorId, isAdmin = false) {
  try {
    const queryParams = new URLSearchParams();
    if (vendorId) queryParams.append("vendor_id", vendorId);
    if (isAdmin) queryParams.append("is_admin", "true");

    const response = await fetch(
      `${API_BASE_URL}/events/${id}?${queryParams}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to delete event");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error deleting event:", error);
    return {
      success: false,
      error: error.message,
      message: "Failed to delete event",
    };
  }
}

export async function getVendorEvents(vendorId) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/events/vendor/my-events?vendor_id=${vendorId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch vendor events");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error fetching vendor events:", error);
    return {
      success: false,
      error: error.message,
      message: "Failed to fetch vendor events",
    };
  }
}

export async function updateEventStatus(id, status) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/events/${id}/status?is_admin=true`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update event status");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error updating event status:", error);
    return {
      success: false,
      error: error.message,
      message: "Failed to update event status",
    };
  }
}
