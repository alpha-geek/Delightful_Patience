module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [2, 100]
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: [10, 15]
      }
    },
    position: {
      type: DataTypes.ENUM('stylist', 'senior_stylist', 'junior_stylist', 'apprentice'),
      defaultValue: 'stylist'
    },
    specialization: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    commissionRate: {
      type: DataTypes.DECIMAL(5, 2), // Percentage (e.g., 25.50 for 25.5%)
      allowNull: false,
      defaultValue: 25.00,
      validate: {
        min: 0,
        max: 100
      }
    },
    hourlyRate: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00,
      validate: {
        min: 0
      }
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    hireDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'employees',
    timestamps: true,
    indexes: [
      {
        fields: ['email']
      },
      {
        fields: ['position']
      },
      {
        fields: ['isActive']
      }
    ]
  });

  return Employee;
};
